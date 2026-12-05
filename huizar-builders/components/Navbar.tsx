"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";
import { site, services } from "@/content/site";

const sections = [
  { href: "#about", label: "The Firm" },
  { href: "#expertise", label: "What We Build" },
  { href: "#work", label: "Who We Serve" },
  { href: "#process", label: "How We Work" },
  { href: "#faq", label: "Questions" },
  { href: "#inquire", label: "Inquiries" },
];

/** The few links shown in the bar itself on larger screens. */
const quick = [
  { href: "/services", label: "Services", page: true },
  { href: "#process", label: "Approach" },
  { href: "#faq", label: "Questions" },
];

type LenisLike = { stop: () => void; start: () => void; scrollTo: (t: string | number, o?: object) => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Everything a keyboard can reach inside the header and the open menu. */
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Scrolls smoothly to an in-page anchor and moves keyboard focus there, so the
 * next Tab continues from the section that was chosen.
 */
export function scrollToId(href: string) {
  const el = document.querySelector<HTMLElement>(href);
  if (!el) return;
  const top = href === "#top" ? 0 : el.getBoundingClientRect().top + window.scrollY;
  const l = lenis();
  if (l) l.scrollTo(top, { duration: 1.8 });
  else window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });

  if (!el.hasAttribute("tabindex")) {
    // A section is not a control: it takes focus once, without a ring.
    el.setAttribute("tabindex", "-1");
    el.style.outline = "none";
    el.addEventListener("blur", () => {
      el.removeAttribute("tabindex");
      el.style.removeProperty("outline");
    }, { once: true });
  }
  el.focus({ preventScroll: true });
}

/**
 * The arrow after an underlined caps link (.link-caps). Drawn, not typed, so
 * the underline stops at the words.
 */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 14 10" className={`h-2.5 w-3.5 flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M0 5h12.5M8.5 1l4 4-4 4" />
    </svg>
  );
}

/** HUIZAR under a single roof pitch. Decorative: the link around it carries the name. */
function Wordmark() {
  return (
    <span className="relative block leading-none">
      <svg aria-hidden="true" viewBox="0 0 120 14" className="mb-1 block h-[8px] w-[84px] opacity-70">
        <path d="M2 13 L60 2 L118 13" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <span className="block font-display text-[1.375rem] leading-none tracking-[0.22em]">HUIZAR</span>{" "}
      {/* 8px, decorative and exempt from the 12px rule (the link has an aria-label). */}
      <span className="mt-1 block font-sans text-[0.5rem] font-semibold uppercase leading-none tracking-[0.62em] opacity-75">
        Builders
      </span>
    </span>
  );
}

/**
 * What sits under the bar. "dark": only the opening plate (.hero-intro), so
 * the bar is fully transparent with white text. "plate": any other navy
 * surface (service plates, the band, the process plate, the footer), where
 * the bar takes a navy, frosted backing so the plate's own titles, cards and
 * bright photographs never print through it. "light": the white page.
 */
export type HeaderTone = "dark" | "plate" | "light";

/**
 * The fixed bar. Transparent with white text over the opening plate, navy and
 * frosted over the other plates, white and frosted over the page; a hairline
 * draws beneath it on arrival and then fills as the page is read. It slides
 * away on the way down and returns on the way up. "Menu" opens a full-screen
 * index with a clip reveal.
 *
 * `initialTone` is the tone of the server HTML (and of a page without
 * scripts): "light" for a page whose top is white (the credits page).
 */
export default function Navbar({ initialTone = "dark" }: { initialTone?: "dark" | "light" } = {}) {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  /** Brings a hidden bar back (e.g. when something in it takes keyboard focus). */
  const reveal = useRef<(() => void) | null>(null);
  const [open, setOpen] = useState(false);
  // See HeaderTone. Corrected from what is actually under the bar on mount.
  const [tone, setTone] = useState<HeaderTone>(initialTone);

  useGSAP(() => {
    const bar = header.current!;
    const sheet = menu.current!;

    // Read what is under the bar at six points (both edges and the centre,
    // near its top and its foot), so a plate edge, a gap between plates or a
    // light block under one corner is not missed. Any light point: light.
    // All navy and all inside the opening plate: transparent. Otherwise the
    // navy backing.
    let frame = 0;
    let timer = 0;
    let last = 0;
    const sample = () => {
      frame = 0;
      last = performance.now();
      const w = window.innerWidth;
      const h = bar.offsetHeight;
      let intro = true;
      for (const y of [6, h - 6]) {
        for (const x of [24, w / 2, w - 24]) {
          const hit = document.elementsFromPoint(x, y).find((el) => !bar.contains(el) && !sheet.contains(el));
          if (hit?.closest<HTMLElement>("[data-header]")?.dataset.header !== "dark") {
            setTone("light");
            return;
          }
          if (!hit.closest(".hero-intro")) intro = false;
        }
      }
      setTone(intro ? "dark" : "plate");
    };
    // Six hit tests cost a little on a slow phone: at most ten reads a second
    // while scrolling (the last one always runs), well inside the bar's 0.5s
    // colour change.
    const queue = () => {
      if (frame || timer) return;
      const wait = 100 - (performance.now() - last);
      if (wait <= 0) frame = requestAnimationFrame(sample);
      else timer = window.setTimeout(() => { timer = 0; frame = requestAnimationFrame(sample); }, wait);
    };
    sample();
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: queue, onRefresh: queue });

    // Motion only: the reading-progress fill, and hiding on the way down.
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.fromTo(bar.querySelector("[data-progress]"), { scaleX: 0 }, {
        scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      let hidden = false;
      const place = (hide: boolean) => {
        if (hide === hidden) return;
        hidden = hide;
        // The extra 32px takes the bar's soft shadow out of view too.
        gsap.to(bar, { yPercent: hide ? -100 : 0, y: hide ? -32 : 0, duration: 0.7, ease: "expo.out", overwrite: true });
      };
      reveal.current = () => place(false);
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (self) => place(self.scroll() > 160 && self.direction === 1),
      });
      return () => {
        reveal.current = null;
        gsap.set(bar, { yPercent: 0, y: 0 });
      };
    });

    // The menu's visibility is set by the open/close effect below, not by the
    // timeline, so a closed menu is always hidden from assistive technology.
    gsap.set(sheet, { clipPath: "inset(0% 0% 100% 0%)", visibility: "hidden" });
    tl.current = gsap.timeline({
      paused: true,
      defaults: { ease: "expo.inOut" },
      onReverseComplete: () => { gsap.set(sheet, { visibility: "hidden" }); },
    })
      .to(sheet, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 })
      // fromTo (not from): the end state is explicit, whatever state a
      // previous timeline left behind (e.g. a remount in development).
      // Opacity only (not autoAlpha), so every link can take focus at once.
      .fromTo(sheet.querySelectorAll("[data-menu-link]"), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.4)
      .fromTo(sheet.querySelectorAll("[data-menu-fade]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.55);

    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  });

  // Play the menu in or out. With reduced motion it simply appears and disappears.
  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    const sheet = menu.current!;
    const instant = reducedMotion();
    if (open) {
      lenis()?.stop();
      gsap.set(sheet, { visibility: "visible" });
      if (instant) t.pause().progress(1);
      else t.timeScale(1).play();
    } else {
      lenis()?.start();
      if (instant || t.progress() === 0) {
        t.pause().progress(0);
        gsap.set(sheet, { visibility: "hidden" });
      } else {
        t.timeScale(1.7).reverse(); // hidden on reverse complete
      }
    }
  }, [open]);

  // While the menu is open the page behind it is inert, Tab cycles through
  // the bar and the menu only, and Esc closes it.
  useEffect(() => {
    if (!open) return;
    const bar = header.current!;
    const sheet = menu.current!;
    // Everything beside the bar and the menu, at every level up to <body>
    // (scripts and Next's route announcer excepted).
    const behind: HTMLElement[] = [];
    for (let node: HTMLElement | null = bar; node && node !== document.body; node = node.parentElement) {
      const parent: HTMLElement | null = node.parentElement;
      if (!parent) break;
      for (const el of Array.from(parent.children)) {
        if (!(el instanceof HTMLElement) || el === node || el.contains(bar) || el.contains(sheet)) continue;
        if (["SCRIPT", "NOSCRIPT", "STYLE", "TEMPLATE", "LINK"].includes(el.tagName) || el.tagName.includes("-")) continue;
        if (!el.hasAttribute("inert")) behind.push(el);
      }
    }
    behind.forEach((el) => el.setAttribute("inert", ""));

    // Touch screens scroll natively (no Lenis): hold the page still.
    const root = document.documentElement;
    const lock = !lenis();
    const overflow = root.style.overflow;
    if (lock) root.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...bar.querySelectorAll<HTMLElement>(FOCUSABLE), ...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)]
        .filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
      if (!items.length) return;
      const at = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && at <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && (at === -1 || at === items.length - 1)) {
        e.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      behind.forEach((el) => el.removeAttribute("inert"));
      if (lock) root.style.overflow = overflow;
      // Focus returns to the button that opened the menu.
      if (sheet.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const anchor = (href: string) => (isHome ? href : `/${href === "#top" ? "" : href}`);

  // Glide to the section when it is on this page (the home page, or the
  // inquiry form that inner pages carry too); otherwise let the link navigate.
  // On inner pages the wordmark always goes home.
  const go = (href: string) => (e: React.MouseEvent) => {
    const wasOpen = open;
    setOpen(false);
    if (!isHome && (href === "#top" || !document.querySelector(href))) return;
    e.preventDefault();
    const wait = wasOpen && !reducedMotion() ? 550 : 0;
    window.setTimeout(() => scrollToId(href), wait);
  };

  const dark = open || tone !== "light";
  const behind = open ? -1 : undefined; // bar controls hidden behind the open menu
  const inMenu = open ? 0 : -1;

  return (
    <>
      <header
        ref={header}
        onFocusCapture={() => reveal.current?.()}
        className={`fixed inset-x-0 top-0 z-header transition-[background-color,color,box-shadow] duration-500 ease-expo ${
          tone === "plate" && !open
            ? "on-dark bg-navy-950/75 text-white backdrop-blur-[12px]"
            : dark
              ? "on-dark bg-transparent text-white"
              : "bg-white/[0.92] text-navy-900 shadow-header backdrop-blur-[12px]"
        }`}
      >
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-20">
          <a
            href={anchor("#top")}
            onClick={go("#top")}
            aria-label={`${site.name}, back to top`}
            className="inline-flex min-h-[44px] items-center"
          >
            <Wordmark />
          </a>

          <div className="flex items-center gap-4 md:gap-8">
            <nav
              aria-label="Primary"
              aria-hidden={open || undefined}
              className={`hidden items-center gap-8 transition-opacity duration-300 lg:flex ${open ? "pointer-events-none opacity-0" : ""}`}
            >
              {quick.map((q) => q.page ? (
                <Link key={q.href} href={q.href} tabIndex={behind} className="link-caps decoration-transparent">{q.label}</Link>
              ) : (
                <a key={q.href} href={anchor(q.href)} onClick={go(q.href)} tabIndex={behind} className="link-caps decoration-transparent">{q.label}</a>
              ))}
            </nav>
            <a
              href={anchor("#inquire")}
              onClick={go("#inquire")}
              tabIndex={behind}
              aria-hidden={open || undefined}
              className={`btn btn-sm hidden transition-opacity duration-300 md:inline-flex ${dark ? "btn-ice" : "btn-satin"} ${open ? "pointer-events-none opacity-0" : ""}`}
            >
              {site.cta}
            </a>
            {/* One signal for assistive technology: the name ("Menu" / "Close
                menu"), not a name and an expanded state that change together. */}
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-controls="site-menu"
              className="group relative -mr-2 inline-flex h-11 min-w-[44px] items-center justify-end gap-3 px-2"
            >
              <span className="caps">{open ? <>Close<span className="sr-only"> menu</span></> : "Menu"}</span>
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span className={`absolute right-0 h-px w-6 bg-current transition-all duration-500 ease-expo ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute right-0 h-px bg-current transition-all duration-500 ease-expo ${open ? "top-1.5 w-6 -rotate-45" : "top-2.5 w-4 group-hover:w-6"}`} />
              </span>
            </button>
          </div>
        </div>
        {/* A hairline that draws across on arrival, then fills as the page is read. */}
        <div className={`container-site transition-opacity duration-300 ${open ? "opacity-0" : ""}`} aria-hidden="true">
          <div className="rule-intro relative h-px bg-current opacity-25" />
          <div className="relative -mt-px h-px">
            <div data-progress className="h-full origin-left scale-x-0 bg-current opacity-70" />
          </div>
        </div>
      </header>

      {/* A dialog by name, without aria-modal: its close button lives in the
          bar, outside it. Modality comes from making the page behind inert. */}
      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-label="Site menu"
        className="on-dark invisible fixed inset-0 z-menu overflow-y-auto overscroll-contain bg-navy-900 bg-footer text-white"
        data-lenis-prevent
      >
        <div className="container-site relative flex min-h-full flex-col justify-between gap-10 pb-10 pt-24 lg:flex-row lg:items-end lg:gap-12 lg:pb-16 lg:pt-32">
          <nav aria-label="Sections">
            <ul className="grid gap-1">
              {sections.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <a
                    href={anchor(l.href)}
                    onClick={go(l.href)}
                    tabIndex={inMenu}
                    data-menu-link
                    className="group/link flex min-h-[44px] items-baseline gap-5 py-1 md:gap-6"
                  >
                    <span className="label w-8 flex-none text-azure-light">({i + 1})</span>
                    <span className="title text-display-lg text-white/90 transition-[transform,color] duration-700 ease-expo group-hover/link:translate-x-3 group-hover/link:text-white">
                      {l.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-sm lg:text-right">
            <p data-menu-fade className="label text-azure-light">(Services)</p>
            <ul className="mt-4">
              {services.map((sv) => (
                <li key={sv.slug} data-menu-fade>
                  <Link
                    href={`/services/${sv.slug}`}
                    onClick={() => setOpen(false)}
                    tabIndex={inMenu}
                    className="inline-flex min-h-[44px] items-center py-1 font-display text-lg leading-snug text-white/80 transition-colors hover:text-white"
                  >
                    {sv.name}
                  </Link>
                </li>
              ))}
              <li data-menu-fade className="mt-1">
                <Link href="/services" onClick={() => setOpen(false)} tabIndex={inMenu} className="link-caps">
                  All services <Arrow />
                </Link>
              </li>
            </ul>
            <p data-menu-fade className="spec mt-8">{site.serviceArea}</p>
            {site.phone && (
              <p data-menu-fade className="mt-3">
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} tabIndex={inMenu} className="inline-flex min-h-[44px] items-center font-display text-3xl transition-colors hover:text-azure-light">
                  {site.phone}
                </a>
              </p>
            )}
            {site.email && (
              <p data-menu-fade>
                <a href={`mailto:${site.email}`} tabIndex={inMenu} className="inline-flex min-h-[44px] items-center text-white/75 transition-colors hover:text-white">
                  {site.email}
                </a>
              </p>
            )}
            <a data-menu-fade href={anchor("#inquire")} onClick={go("#inquire")} tabIndex={inMenu} className="btn btn-ice mt-8">
              {site.cta}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
