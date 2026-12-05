"use client";
import { Fragment, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Lines, { titleLines } from "./motion/Lines";
import Media, { mediaTag, resolveMedia } from "./media/Media";
import { site } from "@/content/site";
import styles from "./ServiceHero.module.css";

type Crumb = { name: string; href?: string };

/** The page's picture: a slot as in content/site.ts, plus where to centre it. */
export type HeroMedia = { src?: string; video?: string; alt?: string; focal?: string };

type Props = {
  kicker: string;
  /** The page's keyword heading (the one H1); its last word is set in italic. */
  title: string;
  crumbs: Crumb[];
  /** The spec line under the title. */
  note?: string;
  media?: HeroMedia;
};

/**
 * The opening plate of an inner page (the services hub and each service): the
 * page's film or photograph (or, without one, the elevation drawing) inside a
 * navy plate, breadcrumbs at the top, and the keyword heading at the foot on a
 * navy scrim. It plays the home hero's first-paint sequence (wipe, line rise,
 * fades), then holds still while the next section slides up over it; once
 * covered, its film and loops rest (data-covered).
 */
export default function ServiceHero({ kicker, title, crumbs, note = site.serviceArea, media }: Props) {
  const root = useRef<HTMLDivElement>(null);

  const slot = { src: media?.src, video: media?.video, alt: media?.alt ?? "" };
  const kind = resolveMedia(slot).kind;
  /** A real film or photograph (not the drawing) fills the plate. */
  const live = kind !== "drawing";
  const film = kind === "film";
  /**
   * Printed in the strip at the foot (the bar covers the top-right corner):
   * "(Representative image)" on stock media, "(Illustrative drawing)" on the
   * drawing, nothing on the firm's own pictures.
   */
  const tag = mediaTag(slot);

  // The plate holds still once its foot reaches the bottom of the screen. It is
  // 88% of a screen tall (560px at least) unless its content needs more (a
  // short phone, a zoomed page): then it scrolls until its foot is in view
  // first, so nothing in it is ever hidden behind the next section.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => el.style.setProperty("--sh-h", `${el.offsetHeight}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Keyboard focus landing in the plate (a breadcrumb, the film toggle) while
  // the next section covers it: bring the plate back into view first, so the
  // focused control is never hidden (WCAG 2.4.11).
  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    // The plate itself taking focus is a scroll already under way (as on the
    // home hero), not a control hidden under the cover.
    if (e.target === e.currentTarget) return;
    const el = root.current;
    const next = el?.nextElementSibling;
    if (!el || !next) return;
    const cover = next.getBoundingClientRect().top;
    if ((e.target as HTMLElement).getBoundingClientRect().bottom <= cover) return; // in view
    const y = Math.max(0, cover + window.scrollY - window.innerHeight);
    if (window.scrollY <= y + 1) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else window.scrollTo(0, y);
  };

  // The opening runs in CSS (globals.css, .hero-intro) so it starts on first
  // paint; GSAP adds the scroll choreography.
  useGSAP(() => {
    const el = root.current!;

    // Covered by the next section: pause the film (filmRegistry) and every CSS
    // loop inside (globals.css) until the reader scrolls back.
    const cover = (on: boolean) => {
      if (on === (el.dataset.covered === "true")) return;
      if (on) el.dataset.covered = "true";
      else el.removeAttribute("data-covered");
    };
    const check = (self: ScrollTrigger) => cover(self.progress > 0.9);
    ScrollTrigger.create({
      trigger: el, start: "top top", end: "bottom top",
      onUpdate: check, onRefresh: check, onEnterBack: check,
      onLeave: () => cover(true), onLeaveBack: () => cover(false),
    });

    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => {
      const scrub = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-sh-media]", { scale: 1.08, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-sh-title]", { yPercent: -40, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-sh-dim]", { opacity: 0.65, ease: "none", scrollTrigger: scrub });
    });
  }, { scope: root });

  return (
    <div
      ref={root}
      data-header="dark"
      onFocus={onFocus}
      className="hero-intro sticky top-0 z-0 flex min-h-[max(88svh,560px)] flex-col bg-white py-2 md:py-3"
      style={{ top: "min(0px, calc(100svh - var(--sh-h, 100svh)))" }}
    >
      <section aria-labelledby="page-title" className="plate flex flex-1 flex-col bg-plate">
        <div data-hero-wipe className="absolute inset-0">
          <div data-sh-media className="absolute inset-0 will-change-transform">
            {live ? (
              // The poster is the first paint; a film starts after load, and its
              // pause control sits in the strip at the foot.
              <div data-hero-photo className="absolute inset-0">
                <Media
                  src={slot.src}
                  video={slot.video}
                  alt={slot.alt}
                  focal={media?.focal}
                  priority
                  sizes="100vw"
                  toggle="external"
                  className="absolute inset-0"
                />
              </div>
            ) : (
              <div
                className="absolute inset-y-0 right-0 w-full opacity-50 md:w-[70%] [&>svg]:h-full [&>svg]:w-full"
                aria-hidden="true"
                data-hero-drawing
                dangerouslySetInnerHTML={{ __html: elevationSvg }}
              />
            )}
          </div>
        </div>
        {/* Text sits only on navy: a veil, the header and title scrims over a
            picture; the left scrim always. See ServiceHero.module.css. */}
        {live && (
          <>
            <div aria-hidden="true" className={`${styles.layer} ${styles.veil}`} />
            <div aria-hidden="true" className={`${styles.layer} ${styles.top}`} />
            <div aria-hidden="true" className={`${styles.layer} ${styles.bottom}`} />
          </>
        )}
        <div aria-hidden="true" className={`${styles.layer} ${styles.left}`} />
        <div data-sh-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-950 opacity-0" />

        <div className="container-site relative z-10 flex flex-1 flex-col justify-between gap-12 pb-10 pt-28 md:pb-14">
          <nav aria-label="Breadcrumb" data-hero-fade style={{ ["--i" as string]: 0 }}>
            {/* White, not white/70: over a picture the crumbs keep 4.5:1 even
                where the sky behind them is at its brightest. Links are
                underlined; the current page is not. */}
            <ol className="caps flex flex-wrap items-center gap-x-3 text-white [--link-hover:#ffffff]">
              <li><Link href="/" className="link-caps min-w-[44px] justify-center">Home</Link></li>
              {crumbs.map((c) => (
                <Fragment key={c.name}>
                  <li aria-hidden="true" className="text-white/50">/</li>
                  {c.href ? (
                    <li><Link href={c.href} className="link-caps">{c.name}</Link></li>
                  ) : (
                    <li aria-current="page" className="inline-flex min-h-[44px] items-center leading-[1.4]">{c.name}</li>
                  )}
                </Fragment>
              ))}
            </ol>
          </nav>

          <div data-sh-title className="will-change-transform">
            <p data-hero-fade style={{ ["--i" as string]: 1 }} className="label leading-[1.4] text-azure-light">
              ({kicker})
            </p>
            <h1 id="page-title" className="title mt-6 max-w-[72rem] text-page-title text-white md:mt-8">
              <Lines lines={titleLines(title)} />
            </h1>
            {/* The strip: where the firm works; the picture's tag; the film's
                pause control (a fixed 44px slot, so nothing moves when it arrives). */}
            <div
              data-hero-fade
              style={{ ["--i" as string]: 3 }}
              className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-4 md:mt-10"
            >
              <p className="spec py-2 text-white/70">{note}</p>
              {(tag || film) && (
                <div className="ml-auto flex items-center gap-4">
                  {tag && <p className="caps leading-[1.4] text-white/70">{tag}</p>}
                  {film && <span data-film-toggle-slot className="-mr-2 flex h-11 w-11 flex-none items-center justify-center" />}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
