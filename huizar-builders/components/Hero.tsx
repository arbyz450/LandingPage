"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION, LARGE } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Lines from "./motion/Lines";
import Media, { mediaTag, resolveMedia } from "./media/Media";
import { hero } from "@/content/site";
import { scrollToId } from "./Navbar";

const slot = { src: hero.image, video: hero.video, alt: hero.imageAlt };
const kind = resolveMedia(slot).kind;
/** A real film or photograph (not the drawing) fills the plate. */
const live = kind !== "drawing";
const film = kind === "film";
/**
 * Printed in the strip row rather than on the picture (the bar covers the
 * top-right corner): "(Representative image)" on stock media, "(Illustrative
 * drawing)" on the drawing, nothing on the firm's own footage.
 */
const tag = mediaTag(slot);

/**
 * The opening plate. On arrival the film (or drawing) is uncovered from the
 * bottom up, the title rises line by line and the rest follows. It then holds
 * still while the firm section slides up over it, the title drifting away a
 * little faster than the page; once covered, its film and loops rest.
 */
export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  // The plate holds still once its foot reaches the bottom of the screen. It
  // is one screen tall unless its content needs more (a short phone, or a
  // zoomed page), in which case it scrolls until its foot is in view first,
  // so nothing in it is ever hidden behind the next section.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => el.style.setProperty("--hero-h", `${el.offsetHeight}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Keyboard focus landing in the hero (its film toggle) while the next
  // section covers it: bring the hero back into view first, so the focused
  // control is never hidden (WCAG 2.4.11).
  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    // The plate itself taking focus is "back to top" (scrollToId("#top")),
    // which is already gliding there: not a control hidden under the cover.
    if (e.target === e.currentTarget) return;
    const el = root.current;
    const next = el?.nextElementSibling;
    if (!el || !next) return;
    const cover = next.getBoundingClientRect().top;
    if ((e.target as HTMLElement).getBoundingClientRect().bottom <= cover) return; // in view
    // The scroll position at which the hero's foot meets the bottom of the screen.
    const y = Math.max(0, cover + window.scrollY - window.innerHeight);
    if (window.scrollY <= y + 1) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else window.scrollTo(0, y);
  };

  // The opening sequence runs in CSS (see globals.css) so it starts on first
  // paint without waiting for scripts. GSAP adds the scroll choreography.
  useGSAP(() => {
    const el = root.current!;

    // Covered by the firm section: pause the film (filmRegistry) and every CSS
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
    const scrub = { trigger: el, start: "top top", end: "bottom top", scrub: true };
    mm.add(MOTION, () => {
      gsap.to("[data-hero-media]", { scale: 1.08, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-hero-title]", { yPercent: -45, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-hero-dim]", { opacity: 0.65, ease: "none", scrollTrigger: scrub });
    });
    // Side by side, the aside lifts away faster than the title.
    mm.add(LARGE, () => {
      gsap.to("[data-hero-aside]", { yPercent: -70, autoAlpha: 0, ease: "none", scrollTrigger: { ...scrub, end: "60% top" } });
    });
    // Stacked under the title, it keeps the title's pace while it fades, so
    // the two never run into each other.
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      const title = el.querySelector<HTMLElement>("[data-hero-title]")!;
      gsap.to("[data-hero-aside]", {
        y: () => -0.45 * 0.6 * title.offsetHeight, autoAlpha: 0, ease: "none",
        scrollTrigger: { ...scrub, end: "60% top", invalidateOnRefresh: true },
      });
    });
  }, { scope: root });

  return (
    <div
      ref={root}
      id="top"
      data-header="dark"
      onFocus={onFocus}
      className="hero-intro sticky top-0 z-0 flex min-h-[max(100svh,620px)] flex-col bg-white py-2 md:min-h-[max(100svh,640px)] md:py-3"
      style={{ top: "min(0px, calc(100svh - var(--hero-h, 100svh)))" }}
    >
      <section aria-labelledby="hero-title" className="plate flex flex-1 flex-col">
        <div data-hero-wipe className="absolute inset-0">
          <div data-hero-media className="absolute inset-0 bg-plate will-change-transform">
            {live ? (
              // The film's poster is the first paint; the film itself starts
              // after load, and its pause control sits in the strip row below.
              <div data-hero-photo className="absolute inset-0">
                <Media
                  src={hero.image}
                  video={hero.video}
                  alt={hero.imageAlt}
                  priority
                  // The poster covers the plate (16:9, cropped): on a screen
                  // wider than that it spans the width; on a squarer desktop
                  // it spans the height, so it is wider than the screen. Sized
                  // for that, the browser picks a file large enough for the
                  // poster, not the film's first frame, to count as the page's
                  // largest paint. Phones and tablets keep 100vw, and the
                  // phone's portrait poster with it.
                  sizes="(max-width: 1023px) 100vw, (min-aspect-ratio: 16/9) 100vw, calc((100vh - 24px) * 16 / 9)"
                  focal="56% 50%"
                  toggle="external"
                  className="absolute inset-0"
                />
              </div>
            ) : (
              <div
                className="absolute inset-y-0 right-0 w-full opacity-60 md:w-[74%] [&>svg]:h-full [&>svg]:w-full"
                aria-hidden="true"
                data-hero-drawing
                dangerouslySetInnerHTML={{ __html: elevationSvg }}
              />
            )}
          </div>
        </div>
        {/* Text sits only in navy scrims: left always; bottom (and a soft top
            under the bar) only over a photograph or film. */}
        <div aria-hidden="true" className="scrim-hero-left" />
        {live && (
          <>
            <div aria-hidden="true" className="scrim-hero-bottom" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(4,11,24,0.6)_0%,rgba(4,11,24,0.45)_45%,rgba(4,11,24,0)_100%)]" />
          </>
        )}
        <div data-hero-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-950 opacity-0" />

        <div className="container-site relative z-10 flex flex-1 flex-col justify-end pb-6 pt-[104px] md:pb-10">
          <div className="grid gap-8 md:gap-10 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <div data-hero-title className="will-change-transform lg:col-span-8">
              <h1 id="hero-title">
                <span data-hero-fade style={{ ["--i" as string]: 0 }} className="label mb-6 block leading-[1.4] text-white/75 md:mb-8">
                  ({hero.kicker})
                </span>{" "}
                <span className="title block text-hero text-white">
                  <Lines lines={hero.lines} />
                </span>{" "}
                <span className="italic-line mt-4 block uppercase text-azure-light md:mt-6">
                  <Lines lines={[hero.italicLine]} offset={hero.lines.length} />
                </span>
              </h1>
            </div>
            <div data-hero-aside className="max-w-[22rem] lg:col-span-4 lg:col-start-9 lg:justify-self-end">
              <p data-hero-fade style={{ ["--i" as string]: 2 }} className="body text-white/75 lg:text-[1rem] lg:leading-[1.8]">
                {hero.aside}
              </p>
              <a
                data-hero-fade
                style={{ ["--i" as string]: 3 }}
                href="#inquire"
                onClick={(e) => { e.preventDefault(); scrollToId("#inquire"); }}
                className="btn btn-ice mt-7"
              >
                {hero.cta}
              </a>
            </div>
          </div>

          {/* The strip: what the firm builds; the picture's tag; a scroll cue
              (two passes as the strip arrives, then still: no loop runs past
              five seconds, WCAG 2.2.2); and the film's pause control (a fixed
              44px slot, so nothing moves when the control arrives). */}
          <div
            data-hero-fade
            style={{ ["--i" as string]: 4 }}
            className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-5 md:mt-14 xl:flex-row xl:items-center xl:justify-between xl:gap-10"
          >
            <p className="spec text-white/70">{hero.strip}</p>
            <div className="flex items-center justify-between gap-6 xl:justify-end">
              {tag && <p className="caps leading-[1.4] text-white/70">{tag}</p>}
              <div className="ml-auto flex items-center gap-4">
                <p aria-hidden="true" className="caps hidden items-center gap-3 text-white/70 sm:flex">
                  Scroll
                  <span className="relative block h-7 w-px overflow-hidden bg-white/20">
                    <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_2s_ease-in-out_1s_2_backwards] bg-white" />
                  </span>
                </p>
                {film && <span data-film-toggle-slot className="flex h-11 w-11 flex-none items-center justify-center" />}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
