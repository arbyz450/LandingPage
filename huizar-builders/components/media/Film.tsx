"use client";
import Image, { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { isRunning, register, request, stopped, type FilmHandle } from "@/lib/filmRegistry";
import { Tag, boxClass } from "./parts";
import styles from "./Media.module.css";

const PAUSE = "Pause background film";
const PLAY = "Play background film";
/**
 * Narrower than this, a film is not worth its bytes: the poster stays. Low
 * enough for a phone's arch card (68vw) and the About figure at 1024px.
 */
const MIN_WIDTH = 240;
/** Fine-grained, so a box taller than the screen is still measured well (see `onScreen`). */
const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);
const pausedKey = (video: string) => `hb-film-paused:${video}`;

export type FilmProps = {
  video: string;
  portrait?: string;
  poster: string;
  portraitPoster?: string;
  alt: string;
  focal?: string;
  sizes?: string;
  priority?: boolean;
  aspect?: "landscape" | "portrait";
  toggle?: "br" | "external" | "none";
  /** Label shown inside the box, e.g. "(Representative image)". */
  tag?: string | null;
  className?: string;
};

type Connection = { saveData?: boolean; effectiveType?: string };
type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Autoplay only without reduced motion, Save-Data or a 2G connection. */
function autoAllowed() {
  const c = (navigator as Navigator & { connection?: Connection }).connection;
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !c?.saveData &&
    !["slow-2g", "2g"].includes(c?.effectiveType ?? "")
  );
}

function firstPaint(fallback: number) {
  const paints = performance.getEntriesByType ? performance.getEntriesByType("paint") : [];
  const fp = paints.find((p) => p.name === "first-paint") ?? paints.find((p) => p.name === "first-contentful-paint");
  return fp ? fp.startTime : fallback;
}

/** Share of the box on screen; a box larger than the viewport counts as full once it fills it. */
function onScreen(e: IntersectionObserverEntry) {
  if (!e.isIntersecting) return 0;
  const root = e.rootBounds ?? { width: window.innerWidth, height: window.innerHeight };
  const box = e.boundingClientRect;
  const area = Math.min(box.width * box.height, root.width * root.height);
  return area > 0 ? Math.min(1, (e.intersectionRect.width * e.intersectionRect.height) / area) : 0;
}

/** The poster: the film's first frame, held above it until real frames show. */
function Poster({ poster, portraitPoster, aspect, sizes, priority, focal }: {
  poster: string; portraitPoster?: string; aspect: "landscape" | "portrait"; sizes: string; priority: boolean; focal: string;
}) {
  const common = { alt: "", fill: true, sizes, priority, className: styles.poster, style: { objectPosition: focal } };
  if (portraitPoster && aspect === "portrait") return <Image src={portraitPoster} {...common} />;
  if (portraitPoster) {
    // Art direction: phones get the first frame of the 9:16 cut they will play.
    const { props: wide } = getImageProps({ ...common, src: poster });
    const { props: tall } = getImageProps({ ...common, src: portraitPoster });
    return (
      <picture>
        <source media="(max-width: 767px)" srcSet={tall.srcSet} sizes={tall.sizes} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...wide} alt="" />
      </picture>
    );
  }
  return <Image src={poster} {...common} />;
}

/**
 * A live film (Hermès pattern): muted, looping, inline, no controls. The server
 * HTML holds only the poster and an empty <video>; the source is attached when
 * the film first plays. See Media.tsx for the rules it follows.
 */
export default function Film({
  video, portrait, poster, portraitPoster, alt,
  focal = "50% 50%", sizes = "100vw", priority = false, aspect = "landscape",
  toggle = "br", tag = null, className = "",
}: FilmProps) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement | null>(null);
  const control = useRef<(() => void) | null>(null);
  /** A film can run here (scripts on, wide enough, no error): the toggle shows. */
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [live, setLive] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null | undefined>(undefined);

  // Before anything else: iOS autoplays only a muted video, and React does not
  // reliably serialise `muted`.
  const setVideo = useCallback((el: HTMLVideoElement | null) => {
    vid.current = el;
    if (el) {
      el.muted = true;
      el.defaultMuted = true;
      el.setAttribute("muted", "");
    }
  }, []);

  useEffect(() => {
    const el = box.current;
    const v = vid.current;
    if (!el || !v) return;
    // Too small to be worth its bytes, or inside a link (where a pause button
    // cannot live): the poster stays, which needs no control.
    // offsetWidth is the layout width, before transforms: a card that starts
    // scaled down at the side of the arch is measured at its full size.
    if (el.offsetWidth < MIN_WIDTH || el.closest("a[href]")) return;

    const mountedAt = performance.now();
    let ratio = 0;
    let ready = false; // the page has loaded (hero: and has had its first paint to itself)
    let blocked = false; // the browser refused autoplay (e.g. iOS Low Power Mode)
    let failed = false;
    let sourced = false;
    let shown = false;
    let allow = autoAllowed();
    let intent: "play" | "pause" | null = null;
    try {
      if (sessionStorage.getItem(pausedKey(video)) === "1") intent = "pause";
    } catch { /* storage unavailable */ }
    const remember = (paused: boolean) => {
      try {
        if (paused) sessionStorage.setItem(pausedKey(video), "1");
        else sessionStorage.removeItem(pausedKey(video));
      } catch { /* storage unavailable */ }
    };

    // Play at >= 50% on screen, pause below 20% (hysteresis in between).
    const wants = (running: boolean) => {
      if (failed || document.visibilityState !== "visible") return false;
      if (el.closest('[data-covered="true"]')) return false;
      if (ratio < (running ? 0.2 : 0.5)) return false;
      if (intent === "pause") return false;
      if (intent === "play") return true;
      return ready && allow && !blocked;
    };

    const fail = () => {
      if (failed) return;
      failed = true;
      v.pause();
      stopped(handle);
      setLive(false);
      setActive(false);
    };

    const handle: FilmHandle = {
      el,
      wants: () => wants(false),
      start: () => {
        if (!sourced) {
          const phone = window.matchMedia("(max-width: 767px)").matches;
          v.src = portrait && (aspect === "portrait" || phone) ? portrait : video;
          v.preload = "auto";
          sourced = true;
        }
        const p = v.play();
        if (p) {
          p.catch((err: { name?: string }) => {
            setPlaying(!v.paused);
            if (err?.name === "NotAllowedError") {
              // Stay on the poster with a Play toggle; a tap may start it.
              blocked = true;
              if (intent === "play") intent = null;
              stopped(handle);
            } else if (err?.name === "NotSupportedError") {
              fail();
            } // AbortError: a pause interrupted the start; nothing to do.
          });
        }
      },
      stop: () => v.pause(),
      sync: () => evaluate(),
    };

    const evaluate = () => {
      const running = isRunning(handle);
      const want = wants(running);
      if (want && !running) request(handle);
      else if (!want && running) {
        v.pause();
        stopped(handle);
      }
    };

    // Poster hand-off: fade only once a real frame has been presented.
    const reveal = () => {
      if (shown || failed) return;
      shown = true;
      setLive(true);
    };
    const onTime = () => {
      if (v.currentTime > 0) {
        v.removeEventListener("timeupdate", onTime);
        reveal();
      }
    };
    const onPlaying = () => {
      setPlaying(true);
      if (shown) return;
      const rvfc = (v as Partial<Pick<HTMLVideoElement, "requestVideoFrameCallback">>).requestVideoFrameCallback;
      if (typeof rvfc === "function") rvfc.call(v, () => reveal());
      else v.addEventListener("timeupdate", onTime);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("error", fail);

    control.current = () => {
      if (!v.paused) {
        intent = "pause";
        remember(true);
        v.pause();
        stopped(handle);
      } else {
        intent = "play";
        remember(false);
        blocked = false;
        // Called inside the click, so the browser treats it as a user gesture.
        if (isRunning(handle)) handle.start();
        else request(handle);
      }
    };

    const unregister = register(handle);
    const io = new IntersectionObserver((entries) => {
      ratio = onScreen(entries[entries.length - 1]);
      evaluate();
    }, { threshold: THRESHOLDS });
    io.observe(el);

    // Reduced motion can change while the page is open.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReduce = () => {
      allow = autoAllowed();
      evaluate();
    };
    if (reduce.addEventListener) reduce.addEventListener("change", onReduce);

    // Start gate. Every film waits for window load; the hero (priority) then
    // also waits for idle time and at least 1200ms after first paint, so its
    // poster, the LCP element, has the bandwidth to itself.
    const w = window as IdleWindow;
    let timer = 0;
    let idle = 0;
    const open = () => {
      ready = true;
      evaluate();
    };
    const afterLoad = () => {
      if (!priority) return open();
      const wait = () => {
        timer = window.setTimeout(open, Math.max(0, firstPaint(mountedAt) + 1200 - performance.now()));
      };
      if (w.requestIdleCallback) idle = w.requestIdleCallback(wait, { timeout: 2000 });
      else timer = window.setTimeout(wait, 1);
    };
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    if (toggle === "external") {
      const scope = el.closest("section, article, [data-film-scope]") ?? document.body;
      setSlot(scope.querySelector<HTMLElement>("[data-film-toggle-slot]"));
    }
    setActive(true);

    return () => {
      io.disconnect();
      unregister();
      window.removeEventListener("load", afterLoad);
      clearTimeout(timer);
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
      if (reduce.removeEventListener) reduce.removeEventListener("change", onReduce);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("error", fail);
      v.removeEventListener("timeupdate", onTime);
      control.current = null;
      v.pause();
      if (sourced) {
        // Stop any download in flight (client-side navigation).
        v.removeAttribute("src");
        v.load();
      }
      setActive(false);
      setLive(false);
      setPlaying(false);
    };
  }, [video, portrait, aspect, priority, toggle]);

  const button = (inline: boolean) => (
    <button
      type="button"
      aria-label={playing ? PAUSE : PLAY}
      onClick={() => control.current?.()}
      className={inline ? styles.toggleInline : styles.toggle}
    >
      <span aria-hidden="true" className={styles.dot}>
        {playing ? (
          <svg viewBox="0 0 10 10" className={styles.icon} fill="currentColor">
            <rect x="2" y="1" width="2" height="8" />
            <rect x="6" y="1" width="2" height="8" />
          </svg>
        ) : (
          <svg viewBox="0 0 10 10" className={styles.icon} fill="currentColor" style={{ marginLeft: 1 }}>
            <path d="M2 1 L9 5 L2 9 Z" />
          </svg>
        )}
      </span>
    </button>
  );

  return (
    <div ref={box} className={`${styles.box} ${boxClass(className)}`} data-media="film" data-state={live ? "live" : "poster"}>
      <div role="img" aria-label={alt} className="absolute inset-0">
        <video
          ref={setVideo}
          className={styles.film}
          style={{ objectPosition: focal }}
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
        <Poster poster={poster} portraitPoster={portraitPoster} aspect={aspect} sizes={sizes} priority={priority} focal={focal} />
      </div>
      {tag && <Tag label={tag} onMedia />}
      {/* The toggle exists only once the film can run (never in the server HTML). */}
      {active && toggle === "br" && button(false)}
      {active && toggle === "external" && slot !== undefined && (slot ? createPortal(button(true), slot) : button(false))}
    </div>
  );
}
