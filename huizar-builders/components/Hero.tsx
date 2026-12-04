"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Lines from "./motion/Lines";
import Photo, { hasMedia } from "./Photo";
import { hero } from "@/content/site";
import { scrollToId } from "./Navbar";

const showMedia = hasMedia(hero.image, hero.imageAlt, hero.video);

/**
 * The opening plate. On arrival the drawing (or film) is uncovered from the
 * bottom up, the title rises line by line and the rest follows. It then stays
 * where it is while the next section slides up over it, the title drifting
 * away a little faster than the page.
 */
export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  // The opening sequence runs in CSS (see globals.css) so it starts on first
  // paint without waiting for scripts. GSAP adds the scroll choreography.
  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      const cover = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-media]", { scale: 1.08, ease: "none", scrollTrigger: cover });
      gsap.to("[data-hero-title]", { yPercent: -45, ease: "none", scrollTrigger: cover });
      gsap.to("[data-hero-aside]", { yPercent: -70, autoAlpha: 0, ease: "none", scrollTrigger: { ...cover, end: "60% top" } });
      gsap.to("[data-hero-dim]", { opacity: 0.65, ease: "none", scrollTrigger: cover });
    });
  }, { scope: root });

  return (
    <div ref={root} id="top" data-header="dark" className="hero-intro sticky top-0 z-0 h-[100svh] min-h-[620px] bg-white py-2 md:py-3">
      <section aria-labelledby="hero-title" className="plate flex h-full flex-col">
        <div data-hero-wipe className="absolute inset-0">
          <div data-hero-media className="absolute inset-0 will-change-transform">
            <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_0%,#1b4588_0%,#0c2147_42%,#071630_78%)]" />
            <div
              className="absolute inset-y-0 right-0 w-full opacity-60 md:w-[74%] [&>svg]:h-full [&>svg]:w-full"
              aria-hidden="true"
              data-hero-drawing
              dangerouslySetInnerHTML={{ __html: elevationSvg }}
            />
            {/* A real film or photograph replaces the drawing once the file and its description exist. */}
            {showMedia && (
              <div data-hero-photo className="absolute inset-0">
                <Photo src={hero.image} video={hero.video} alt={hero.imageAlt} priority className="h-full w-full" />
              </div>
            )}
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,22,48,0.92)_0%,rgba(7,22,48,0.55)_42%,rgba(7,22,48,0)_78%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgba(7,22,48,0.85)_0%,rgba(7,22,48,0)_100%)]" />
        <div data-hero-dim className="pointer-events-none absolute inset-0 bg-navy-950 opacity-0" />

        <div className="container-site relative z-10 flex flex-1 flex-col justify-end pb-6 pt-24 md:pb-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div data-hero-title className="will-change-transform lg:col-span-8">
              <h1 id="hero-title">
                <span data-hero-fade style={{ ["--i" as string]: 0 }} className="label mb-6 block text-white/75 md:mb-8">
                  ({hero.kicker})
                </span>{" "}
                <span className="title block text-display-2xl">
                  <Lines lines={hero.lines} />
                </span>{" "}
                <span className="display mt-4 block text-display-sm italic text-azure-light md:mt-6 md:text-display-md">
                  <Lines lines={[hero.italicLine]} offset={hero.lines.length} />
                </span>
              </h1>
            </div>
            <div data-hero-aside className="max-w-sm lg:col-span-4 lg:col-start-9 lg:justify-self-end">
              <p data-hero-fade style={{ ["--i" as string]: 2 }} className="text-[0.95rem] leading-relaxed text-white/75">{hero.aside}</p>
              <a
                data-hero-fade
                style={{ ["--i" as string]: 3 }}
                href="#inquire"
                onClick={(e) => { e.preventDefault(); scrollToId("#inquire"); }}
                className="pill-light mt-7"
              >
                {hero.cta}
              </a>
            </div>
          </div>

          <div data-hero-fade style={{ ["--i" as string]: 4 }} className="mt-10 flex items-center justify-between gap-6 border-t border-white/15 pt-5 md:mt-14">
            <p className="tiny text-white/65">{hero.strip}</p>
            <p className="tiny flex items-center gap-3 text-white/65">
              Scroll
              <span className="relative block h-7 w-px overflow-hidden bg-white/20">
                <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_2s_ease-in-out_infinite] bg-white" />
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
