"use client";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { gsap, useDeferredGSAP, MOTION, LARGE } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { resolveMedia, tagFor, type DrawingName } from "@/lib/media";
import { projects, audiences, audiencesIntro } from "@/content/site";
import Lines from "./motion/Lines";
import { revealFocusable } from "./motion/revealFocusable";
import Media from "./media/Media";
import { Tag } from "./media/parts";
import styles from "./Work.module.css";

type Card = {
  key: string;
  /** How the controls name it: "Corporate occupiers", or a project's name. */
  name: string;
  /** Caption running head (audiences). */
  label?: string;
  title: string;
  text?: string;
  /** Projects: "type · location", then the details, as spec lines. */
  spec?: string;
  details?: string;
  href?: string;
  linkLabel?: string;
  src?: string;
  video?: string;
  alt: string;
  drawing: DrawingName;
  focal: string;
  zoom: number;
  kind: "film" | "photo" | "drawing";
  /** "(Representative image)", "(Illustrative drawing)", or null for the firm's own pictures. */
  tag: string | null;
};

/**
 * Where each audience picture is framed in a portrait card: the photograph's
 * focal point, or, while it is a drawing, the sheet's position and zoom.
 */
const LOOK: Record<string, { photo: string; drawing: string; zoom: number }> = {
  owners: { photo: "25% 50%", drawing: "30% 40%", zoom: 1.15 },
  occupiers: { photo: "42% 50%", drawing: "60% 50%", zoom: 1 },
  "asset-managers": { photo: "55% 50%", drawing: "78% 28%", zoom: 1.35 },
  advisers: { photo: "50% 50%", drawing: "50% 50%", zoom: 1 },
};
const SHEETS: DrawingName[] = ["elevation", "section", "plan"];

function toCard(base: Omit<Card, "kind" | "tag" | "focal" | "zoom">, look?: { photo: string; drawing: string; zoom: number }): Card {
  const media = resolveMedia({ src: base.src, video: base.video, alt: base.alt, drawing: base.drawing });
  const drawn = media.kind === "drawing";
  return {
    ...base,
    kind: media.kind,
    tag: tagFor(media),
    focal: (drawn ? look?.drawing : look?.photo) ?? "50% 50%",
    zoom: drawn ? look?.zoom ?? 1 : 1,
  };
}

// Real, completed projects take this section over as soon as any are added.
// Until then it sets out who the firm builds for, each linked to the service
// that fits, so nothing on the page is invented.
const usingProjects = projects.length > 0;
const cards: Card[] = usingProjects
  ? projects.map((p, i) => {
      const x = p as typeof p & { video?: string; location?: string };
      return toCard({
        key: `project-${i}`,
        name: p.name,
        title: p.name,
        spec: [p.type, x.location].filter(Boolean).join(" · "),
        details: p.details,
        src: p.image,
        video: x.video,
        alt: p.imageAlt,
        drawing: SHEETS[i % SHEETS.length],
      });
    })
  : audiences.map((a) =>
      toCard(
        {
          key: a.key,
          name: a.label,
          label: a.label,
          title: a.title,
          text: a.text,
          href: a.href,
          linkLabel: a.linkLabel,
          src: a.image,
          video: a.video,
          alt: a.imageAlt ?? "",
          drawing: a.drawing,
        },
        LOOK[a.key],
      ),
    );
const N = cards.length;

const intro = usingProjects
  ? { label: "Selected work", lines: ["Selected", "*work*"], body: "A selection of completed work. More is available in a private presentation." }
  : audiencesIntro;

const mod = (a: number, n: number) => ((a % n) + n) % n;
/** Signed circular distance: for 4 cards, -1, 0, 1 or 2. */
const circ = (a: number, n: number) => {
  const m = mod(a, n);
  return m > n / 2 ? m - n : m;
};
const slotName = (d: number) => (d < -2 ? "out-l" : d > 2 ? "out-r" : String(d));

/** How far below its place each card starts, by slot, so the cards rise at different speeds. */
const RISE: Record<string, number> = { "-2": 160, "-1": 90, "0": 200, "1": 60, "2": 140 };

const SIZES = "(min-width: 1024px) 32vw, (min-width: 470px) 320px, 68vw";
const STAGE_ID = "work-slides";

type View = { index: number; prev: number; turn: number; dir: 1 | -1 };
type Move = { slot: string; phase: "exit" | "jump" | "enter" };
type Moves = Record<number, Move>;
const NO_MOVES: Moves = {};

/**
 * Who we serve (or, once there are any, selected projects): a satin band whose
 * bottom edge runs behind an arch of touching, frameless pictures, with a live
 * caption below. Numbered stops, arrows, the arrow keys, a click on a side card
 * or a horizontal drag change the slide; nothing moves on its own. Below 1024px
 * the pictures sit in a centred scroll-snap track.
 */
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const captions = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>({ index: 0, prev: -1, turn: 0, dir: 1 });
  const [moves, setMoves] = useState<Moves>(NO_MOVES);
  const [announce, setAnnounce] = useState("");
  const viewRef = useRef(view);
  /** The arch layout (>= 1024px) and motion allowed: read live, no re-render. */
  const large = useRef(false);
  const motion = useRef(false);
  /** While the track scrolls to a card, the cards it passes do not take over. */
  const pending = useRef<number | null>(null);
  const pendingTimer = useRef(0);
  const timers = useRef<number[]>([]);
  const refocus = useRef<"caption" | "track" | null>(null);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const dragged = useRef(false);

  const stopMoves = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  /** Phones and tablets: bring a card to the centre of the track. */
  const scrollToCard = useCallback((i: number, smooth: boolean) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(`[data-arch-card="${i}"]`);
    if (!el || !card) return;
    const t = el.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    pending.current = i;
    window.clearTimeout(pendingTimer.current);
    pendingTimer.current = window.setTimeout(() => (pending.current = null), smooth ? 1200 : 100);
    el.scrollTo({ left: el.scrollLeft + c.left - t.left - (t.width - c.width) / 2, behavior: smooth ? "smooth" : "auto" });
  }, []);

  const go = useCallback(
    (target: number, opts: { step?: 1 | -1; fromScroll?: boolean } = {}) => {
      if (N < 2) return;
      const cur = viewRef.current;
      const from = cur.index;
      const to = mod(target, N);
      if (to === from) return;
      const dir: 1 | -1 = opts.step ?? (circ(to - from, N) > 0 ? 1 : -1);
      const delta = dir > 0 ? mod(to - from, N) : -mod(from - to, N);

      // Keep keyboard focus on something that stays on screen.
      const focused = document.activeElement;
      if (focused && captions.current?.contains(focused)) refocus.current = "caption";
      else if (focused && focused !== track.current && track.current?.contains(focused)) refocus.current = "track";

      stopMoves();
      if (large.current && motion.current) {
        // A card that wraps round (with 4 cards, the one leaving at the far
        // side) slides out past the edge, jumps across unseen and slides in
        // from the other side, instead of crossing the whole arch.
        const exit: Moves = {};
        const jump: Moves = {};
        const enter: Moves = {};
        for (let i = 0; i < N; i++) {
          const before = circ(i - from, N);
          const after = circ(i - to, N);
          if (before - delta === after) continue;
          exit[i] = { slot: delta > 0 ? "out-l" : "out-r", phase: "exit" };
          jump[i] = { slot: delta > 0 ? "out-r" : "out-l", phase: "jump" };
          enter[i] = { slot: slotName(after), phase: "enter" };
        }
        if (Object.keys(exit).length) {
          setMoves(exit);
          timers.current.push(
            window.setTimeout(() => {
              flushSync(() => setMoves(jump));
              track.current?.getBoundingClientRect(); // apply the jump before the way in starts
              setMoves(enter);
              timers.current.push(window.setTimeout(() => setMoves(NO_MOVES), 480));
            }, 450),
          );
        } else setMoves(NO_MOVES);
      } else setMoves(NO_MOVES);

      if (!large.current && !opts.fromScroll) scrollToCard(to, motion.current);

      const next: View = { index: to, prev: from, turn: cur.turn + 1, dir };
      viewRef.current = next;
      setView(next);
      const c = cards[to];
      setAnnounce(`${c.label ? `${c.name}: ${c.title}` : c.title}. ${to + 1} of ${N}.`);
    },
    [scrollToCard, stopMoves],
  );

  // Layout mode and motion preference, kept current.
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const mo = window.matchMedia(MOTION);
    const read = () => {
      large.current = lg.matches;
      motion.current = mo.matches;
    };
    const onLayout = () => {
      read();
      stopMoves();
      setMoves(NO_MOVES);
      const el = track.current;
      if (!el) return;
      if (lg.matches) el.scrollLeft = 0;
      else scrollToCard(viewRef.current.index, false);
    };
    read();
    lg.addEventListener("change", onLayout);
    mo.addEventListener("change", read);
    return () => {
      lg.removeEventListener("change", onLayout);
      mo.removeEventListener("change", read);
      stopMoves();
      window.clearTimeout(pendingTimer.current);
    };
  }, [scrollToCard, stopMoves]);

  // Phones and tablets: the card nearest the centre of the track is the active
  // one, read once per frame while it scrolls. (A visibility threshold is not
  // enough: on tablets a 320px card's neighbours are two-thirds visible.)
  useEffect(() => {
    const el = track.current;
    if (!el || N < 2) return;
    let frame = 0;
    const pick = () => {
      frame = 0;
      if (large.current) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let gap = Infinity;
      el.querySelectorAll<HTMLElement>("[data-arch-card]").forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
        if (d < gap) {
          gap = d;
          best = i;
        }
      });
      if (pending.current !== null) {
        if (best !== pending.current) return;
        pending.current = null;
      }
      if (best !== viewRef.current.index) go(best, { fromScroll: true });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [go]);

  // Only the active card is interactive and readable; side cards are reached
  // through their own "Show ..." button. (Set here rather than as a prop, so
  // the attribute is handled the same way by every React version.)
  useEffect(() => {
    track.current?.querySelectorAll<HTMLElement>("[data-arch-frame]").forEach((f) => {
      f.toggleAttribute("inert", Number(f.dataset.archFrame) !== view.index);
    });
    const where = refocus.current;
    if (!where) return;
    refocus.current = null;
    const link = where === "caption" ? captions.current?.querySelector<HTMLElement>(`[data-arch-caption="${view.index}"] a`) : null;
    (link ?? track.current)?.focus({ preventScroll: true });
  }, [view.index]);

  useDeferredGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => {
      reveals(el);
      return revealFocusable(el);
    });
    // Elyse H: the pictures rise into the arch at different speeds.
    mm.add(LARGE, () => {
      const stage = track.current!;
      gsap.utils.toArray<HTMLElement>("[data-arch-rise]", el).forEach((r) => {
        const d = circ(Number(r.dataset.archRise) - viewRef.current.index, N);
        gsap.fromTo(r, { y: RISE[String(d)] ?? 120 }, {
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: stage, start: "top bottom", end: "top 25%", scrub: 0.8 },
        });
      });
    });
  }, root);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (N < 2 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    go(viewRef.current.index + step, { step });
  };

  // A horizontal drag of 40px or more on the arch (mouse, pen or touch).
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!large.current || N < 2 || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const s = drag.current;
    drag.current = null;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(e.clientY - s.y)) return;
    dragged.current = true;
    window.setTimeout(() => (dragged.current = false), 0);
    const step = dx < 0 ? 1 : -1;
    go(viewRef.current.index + step, { step });
  };
  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (!dragged.current) return;
    dragged.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  if (N === 0) return null;
  const { index, prev, turn, dir } = view;
  const pan = turn > 0 ? `${dir > 0 ? "r" : "l"}${turn % 2}` : undefined;

  return (
    <section
      ref={root}
      id="work"
      data-header="light"
      aria-labelledby="work-title"
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
      className={`${styles.root} relative bg-white pb-28`}
    >
      {/* Without scripts, every caption is shown, one under another, and the
          controls (which need scripts) are left out. */}
      <noscript>
        <style>{`[data-arch-caption]{visibility:visible!important;opacity:1!important;grid-area:auto!important}[data-arch-captions]{row-gap:3.5rem}[data-arch-controls]{display:none!important}`}</style>
      </noscript>

      {/* The satin band: navy at the top left, cobalt at the bottom right. No azure-light on it. */}
      <div data-header="dark" className={`plate band ${styles.band} pt-20 md:pt-28`}>
        <div className="container-site relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p data-fade className="label py-4 text-white/85">({intro.label})</p>
          {N > 1 && (
            <div data-arch-controls data-fade-focus className="-mr-3 flex flex-wrap items-center max-sm:-ml-3">
              <div role="group" aria-label="Choose a slide" className="flex flex-wrap">
                {cards.map((c, i) => {
                  const current = i === index;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      aria-controls={STAGE_ID}
                      aria-current={current ? "true" : undefined}
                      aria-label={`${i + 1}: ${c.name}`}
                      onClick={() => go(i)}
                      className={`label relative flex h-11 min-w-[2.75rem] items-center justify-center transition-colors duration-500 ${
                        current ? "text-white" : "text-white/80 hover:text-white"
                      }`}
                    >
                      ({i + 1})
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-2 left-1/2 h-px w-4 -translate-x-1/2 bg-white transition-transform duration-500 ease-expo ${
                          current ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="ml-2 flex">
                <button
                  type="button"
                  aria-controls={STAGE_ID}
                  aria-label="Previous slide"
                  onClick={() => go(viewRef.current.index - 1, { step: -1 })}
                  className="group flex h-11 w-11 items-center justify-center text-white"
                >
                  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className="transition-transform duration-500 ease-expo group-hover:-translate-x-0.5">
                    <path d="M12.5 4.5 7 10l5.5 5.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-controls={STAGE_ID}
                  aria-label="Next slide"
                  onClick={() => go(viewRef.current.index + 1, { step: 1 })}
                  className="group flex h-11 w-11 items-center justify-center text-white"
                >
                  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className="transition-transform duration-500 ease-expo group-hover:translate-x-0.5">
                    <path d="M7.5 4.5 13 10l-5.5 5.5" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="container-site relative text-center">
          <h2 id="work-title" data-lines className="title mt-16 text-display-xl text-white">
            <Lines lines={intro.lines} />
          </h2>
          <span data-rule aria-hidden="true" className="hair" />
          <p data-fade className="body mx-auto">{intro.body}</p>
        </div>
      </div>

      {/* The arch (>= 1024px) or the snap track: one card per slide. */}
      <div
        ref={track}
        id={STAGE_ID}
        role="group"
        aria-label="Slides"
        tabIndex={0}
        className={styles.track}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        <div className={styles.row}>
          {cards.map((c, i) => {
            const active = i === index;
            const move = moves[i];
            return (
              <div
                key={c.key}
                data-arch-card={i}
                data-slot={move?.slot ?? slotName(circ(i - index, N))}
                data-phase={move?.phase}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${N}`}
                className={styles.card}
              >
                <div data-arch-rise={i} className={styles.rise}>
                  <div data-arch-frame={i} data-film-scope className={styles.frame}>
                    <div data-pan={pan} className={styles.pan}>
                      {/* Films play on the active card only. */}
                      <div data-covered={active ? undefined : "true"} className="absolute inset-0">
                        <Media
                          src={c.src}
                          video={c.video}
                          alt={c.alt}
                          drawing={c.drawing}
                          focal={c.focal}
                          zoom={c.zoom}
                          sizes={SIZES}
                          aspect="portrait"
                          toggle="external"
                          className="absolute inset-0"
                        />
                      </div>
                    </div>
                    {c.tag && (
                      <span data-on={active} className={styles.tag}>
                        <Tag label={c.tag} onMedia={c.kind !== "drawing"} />
                      </span>
                    )}
                    {c.kind === "film" && <span data-film-toggle-slot className="absolute bottom-2 right-2 z-[3] flex lg:bottom-4 lg:right-4" />}
                  </div>
                  {!active && N > 1 && (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={`Show ${c.name}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => go(i)}
                      className="absolute inset-0 z-[4] cursor-pointer"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* The caption of the active card. All are in the HTML; the live line tells screen readers which one is showing. */}
      <div ref={captions} className="container-site mt-10 text-center">
        <p className="sr-only" aria-live="polite" aria-atomic="true">{announce}</p>
        <div data-arch-captions className={`${styles.captions} mx-auto max-w-[30rem]`}>
          {cards.map((c, i) => {
            const state = i === index ? (turn > 0 ? "in" : "on") : i === prev ? "out" : "off";
            return (
              <div key={c.key} data-arch-caption={i} data-state={state} aria-hidden={state === "out" || undefined} className={styles.caption}>
                {c.label && <p className="label leading-[1.4] text-ink-3">({c.label})</p>}
                <h3 className={`title text-display-sm text-navy-900 ${c.label ? "mt-3" : ""}`}>{c.title}</h3>
                {c.spec && <p className="spec mt-3">{c.spec}</p>}
                {c.details && <p className="spec mt-1">{c.details}</p>}
                {c.text && <p className="body mx-auto mt-4">{c.text}</p>}
                {c.href && c.linkLabel && (
                  <Link href={c.href} tabIndex={state === "out" ? -1 : undefined} className="link-caps mt-6">
                    {c.linkLabel} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
