"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION, DESKTOP } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Split from "./motion/Split";
import Photo from "./Photo";
import availableJson from "@/content/images.generated.json";
import { site } from "@/content/site";
import { scrollToId } from "./Navbar";

const available: string[] = availableJson;
const hasPhoto = available.includes("/images/hero.jpg");

/** A line-drawn house that draws itself as the intro band scrolls into view. */
function HouseLines() {
  const d = (path: string) => <path data-draw pathLength={1} d={path} />;
  return (
    <svg viewBox="0 0 220 150" aria-hidden="true" className="h-auto w-[170px] md:w-[210px]" fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke">
      {d("M6 146 H214")}
      {d("M24 146 V78 L110 26 L196 78 V146")}
      {d("M12 86 L110 18 L208 86")}
      {d("M150 50 V30 H166 V60")}
      {d("M96 146 V104 H124 V146")}
      {d("M40 92 H78 V124 H40 Z")}
      {d("M59 92 V124")}
      {d("M142 92 H180 V124 H142 Z")}
      {d("M161 92 V124")}
      {d("M98 66 a12 12 0 0 1 24 0 V78 H98 Z")}
    </svg>
  );
}

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  // The opening sequence runs in CSS (see globals.css) so it starts on first
  // paint without waiting for scripts. GSAP adds the scroll choreography.
  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.to("[data-hero-media]", {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-title]", {
        yPercent: -30, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
      });
      // The intro: house drawing and divider draw as the band rises.
      gsap.fromTo("[data-draw]", { strokeDasharray: 1, strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none", stagger: 0.06,
        scrollTrigger: { trigger: "[data-intro]", start: "top 85%", end: "top 25%", scrub: 0.6 },
      });
      gsap.fromTo("[data-intro-rule]", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: "[data-intro]", start: "top 80%", end: "top 35%", scrub: 0.6 },
      });
      gsap.from("[data-intro-fade]", {
        y: 30, autoAlpha: 0, stagger: 0.1, duration: 1.4,
        scrollTrigger: { trigger: "[data-intro]", start: "top 70%" },
      });
    });
    mm.add(DESKTOP, () => {
      gsap.to("[data-hero-aside]", {
        yPercent: -60, autoAlpha: 0, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "70% top", scrub: true },
      });
    });
  }, { scope: root });

  return (
    <div ref={root} id="top" className="hero-intro field-blue relative overflow-hidden text-white">
      <section data-hero className="relative flex min-h-[640px] flex-col pt-[76px] md:h-[100svh]">
        <div data-hero-media className="absolute inset-0 will-change-transform">
          <div className="absolute inset-0 opacity-50 blueprint-grid" />
          <div
            className="absolute inset-y-0 right-0 w-full opacity-60 md:w-[78%] [&>svg]:h-full [&>svg]:w-full"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: elevationSvg }}
          />
          {/* Real photography replaces the drawing once /public/images/hero.jpg exists. */}
          {hasPhoto && (
            <div data-hero-photo className="absolute inset-0">
              <Photo src="/images/hero.jpg" alt="A completed Huizar Builders residence at dusk" priority className="h-full w-full" />
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,33,71,0.92)_0%,rgba(12,33,71,0.55)_45%,rgba(12,33,71,0)_80%)]" />

        <div className="container-site relative z-10 flex flex-1 flex-col justify-end pb-10 md:pb-14">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div data-hero-title className="will-change-transform">
              <p data-hero-fade style={{ ["--i" as string]: 0 }} className="kicker mb-4 text-[0.85rem] text-white md:text-base">
                What we build
              </p>
              <h1 className="grand text-display-2xl text-white">
                <Split text="Custom" />
                <br />
                <Split text="Homes" offset={1} />
              </h1>
              <p className="display mt-4 text-display-md italic text-azure-light md:mt-6">
                <Split text="built to endure." offset={2} />
              </p>
            </div>
            <div data-hero-aside className="max-w-sm lg:mb-3">
              <div data-hero-fade style={{ ["--i" as string]: 3 }}>
                <p className="text-[1.02rem] leading-relaxed text-white/80">
                  Estates, hillside homes and whole-home renovations, engineered and finished to a
                  standard you will feel for generations.
                </p>
                <a
                  href="#inquire"
                  onClick={(e) => { e.preventDefault(); scrollToId("#inquire"); }}
                  className="btn-light mt-7"
                >
                  Arrange a Private Consultation <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          <div data-hero-fade style={{ ["--i" as string]: 4 }} className="mt-10 flex items-center justify-between border-t border-white/20 pt-5 md:mt-14">
            <p className="kicker-sm text-white/70">
              Design · Build · Renovate<span className="hidden sm:inline"><span className="mx-3 text-white/30">|</span>{site.serviceArea}</span>
            </p>
            <p className="kicker-sm flex items-center gap-3 text-white/60">
              Scroll
              <span className="relative block h-7 w-px overflow-hidden bg-white/20">
                <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_2s_ease-in-out_infinite] bg-white" />
              </span>
            </p>
          </div>
        </div>
      </section>

      <section data-intro aria-labelledby="intro-title" className="relative border-t border-white/10 bg-cobalt/40">
        <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-0">
          <div className="relative lg:col-span-4">
            <h2 id="intro-title" data-intro-fade className="display relative z-10 text-display-md">
              Custom Home<br />Construction
            </h2>
            <div className="mt-6 text-white/45 lg:absolute lg:-bottom-6 lg:right-6 lg:mt-0">
              <HouseLines />
            </div>
          </div>
          <div aria-hidden="true" className="hidden lg:col-span-1 lg:flex lg:justify-center">
            <span data-intro-rule className="block h-full w-px origin-top bg-white/50" />
          </div>
          <div className="space-y-6 text-[1.05rem] leading-[1.75] text-white/85 lg:col-span-7">
            <p data-intro-fade>
              Huizar Builders is a principal-led general contractor for private residences. We build
              new custom homes, restore and expand existing ones, and take on the steep, constrained
              sites other builders decline, with the engineering planned before ground is broken.
            </p>
            <p data-intro-fade>
              We accept a limited number of commissions each year, so a principal of the firm is
              present on every one. Budgets are open-book, reporting is weekly and in writing, and the
              same team stays with your home from preconstruction to handover and beyond.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
