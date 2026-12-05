"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION, DESKTOP } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { process, processIntro, processMedia } from "@/content/site";
import Lines from "./motion/Lines";
import Media, { mediaTag, resolveMedia } from "./media/Media";

const slot = { src: processMedia.image, video: processMedia.video, alt: processMedia.imageAlt, drawing: "plan" as const };
/** A film needs a pause control; it sits in the footnote row (bottom right of the plate). */
const film = resolveMedia(slot).kind === "film";
/** "(Representative image)" on stock media, "(Illustrative drawing)" on the drawing. */
const tag = mediaTag(slot);

// Two cards above, three below, set off the grid like notes pinned to a sheet.
// The staggered 12-column layout starts at 1280px: narrower, a three-column card
// is too slim for "PRECONSTRUCTION" at display-sm, so 1024-1279 uses 3 columns.
const PLACE = [
  "xl:col-span-3 xl:col-start-1 xl:row-start-1",
  "xl:col-span-3 xl:col-start-4 xl:row-start-1 xl:mt-16",
  "xl:col-span-3 xl:col-start-1 xl:row-start-2",
  "xl:col-span-3 xl:col-start-6 xl:row-start-2 xl:mt-10",
  "xl:col-span-3 xl:col-start-9 xl:row-start-2 xl:mt-24",
];

/** "Closeout & Turnover" -> "Closeout &" + italic "Turnover". */
function cardTitle(title: string) {
  const parts = title.split(" & ");
  return parts.map((part, k) => (
    <span key={k} className={k > 0 ? "italic" : undefined}>
      {part}
      {k < parts.length - 1 ? " & " : ""}
    </span>
  ));
}

/**
 * How we work: the process film plate. A navy panel slides away (>= 768px) to
 * uncover a picture held still behind the plate, and the five stages arrive on
 * frosted, notched cards in a staggered 2 + 3 layout.
 *
 * Contrast (white worst case under the picture, i.e. any future film): the
 * picture runs at 70% over the plate and the scrim's middle stop is .6 (the
 * spec's .5 leaves white/80 card text at 3.7:1 over a white frame). With a
 * navy .2 tint in the glass, card text at white/80 is >= 5.2:1, the "(n)"
 * labels at white/80 >= 5.3:1 and the footnote at white/70 >= 7:1.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => {
      reveals(el);
      gsap.from("[data-card]", {
        y: 60, autoAlpha: 0, duration: 1.4, ease: "expo.out", stagger: 0.14,
        scrollTrigger: { trigger: "[data-cards]", start: "top 75%" },
      });
    });
    mm.add(DESKTOP, () => {
      // The picture moves against the scroll, so it seems to stay put behind the plate.
      gsap.fromTo("[data-proc-bg]", { yPercent: -18 }, {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
      // The dark panel exists only here (hidden without JS, on phones and with
      // reduced motion), and slides away to uncover the picture from the foot up.
      gsap.set("[data-proc-cover]", { display: "block" });
      gsap.fromTo("[data-proc-cover]", { yPercent: 0 }, {
        yPercent: -100, ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "top 15%", scrub: true },
      });
    });
  }, root);

  return (
    // overflow-clip (not hidden): it still clips to the plate's radius, but is
    // not a scroll container, so the picture can stay sticky on phones.
    <section
      ref={root}
      id="process"
      data-header="dark"
      aria-labelledby="process-title"
      className="plate min-h-[100svh] overflow-clip bg-plate"
    >
      {/* (a) The picture. Phones: held in a sticky, screen-high frame while the
          cards scroll over it. From 768px: 140% of the plate, moved by the
          scroll (above), as the spec draws it. */}
      <div data-proc-bg className="absolute inset-0 opacity-70 md:-inset-y-[20%] md:will-change-transform">
        <div className="sticky top-0 h-[100svh] md:static md:h-full">
          <Media {...slot} sizes="100vw" toggle="external" className="absolute inset-0" />
        </div>
      </div>
      {/* Its honesty tag, top right of the plate (the picture's own top edge sits
          outside the plate from 768px), on the scrim's deep navy top. */}
      {tag && (
        <span className="caps pointer-events-none absolute right-4 top-4 z-[3] max-w-[calc(100%-2rem)] text-right leading-[1.4] text-white/70 md:right-6 md:top-6 lg:right-8 lg:top-8">
          {tag}
        </span>
      )}

      {/* (b) The scrim: deep navy at the title, lighter through the cards. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,48,0.9)_0%,rgba(7,22,48,0.6)_45%,rgba(7,22,48,0.85)_100%)]"
      />

      {/* (c) The dark panel that scrolls away. */}
      <div data-proc-cover aria-hidden="true" className="absolute inset-0 z-[1] hidden bg-navy-900 bg-plate will-change-transform" />

      {/* (d) Content. */}
      <div className="container-site relative z-[2] py-20 md:py-28 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-fade className="label text-azure-light">({processIntro.label})</p>
            <h2 id="process-title" data-lines className="title mt-8 text-balance text-display-lg">
              <Lines lines={processIntro.lines} />
            </h2>
            <span data-rule data-delay="0.3" aria-hidden="true" className="hair-left mb-0" />
          </div>
          <p data-fade data-delay="0.2" className="body text-white/80 lg:col-span-3 lg:col-start-10 lg:self-end">
            {processIntro.body}
          </p>
        </div>

        <ol data-cards className="mt-20 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12">
          {process.map((p, i) => (
            <li key={p.step} data-card className={PLACE[i] ?? ""}>
              {/* Glass from 768px (blur + a navy .2 tint for contrast); a solid
                  rgba(7,22,48,.72) below, where backdrop blur is too costly. */}
              <div className="notched frost flex min-h-[15rem] flex-col justify-between p-6 md:min-h-[17rem] md:bg-[linear-gradient(rgba(7,22,48,0.2),rgba(7,22,48,0.2))]">
                <h3 className="title text-display-sm">{cardTitle(p.title)}</h3>
                <p className="small mt-6 text-white/80">{p.body}</p>
              </div>
              {/* The list already numbers the stages for assistive technology. */}
              <p aria-hidden="true" className="label mt-3 text-center text-white/80">({i + 1})</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex items-center justify-between gap-6">
          <p className="caps leading-[1.6] text-white/70">Every project is scheduled individually. Stages overlap; none is skipped.</p>
          {/* A fixed 44px slot, so nothing moves when the film's control arrives. */}
          {film && <span data-film-toggle-slot className="-mr-2 flex h-11 w-11 flex-none" />}
        </div>
      </div>
    </section>
  );
}
