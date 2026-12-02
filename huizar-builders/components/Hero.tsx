"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Split from "./motion/Split";
import Photo from "./Photo";
import availableJson from "@/content/images.generated.json";
import { site } from "@/content/site";

const available: string[] = availableJson;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // The opening sequence runs in CSS (see globals.css) so it starts on first
  // paint without waiting for scripts. GSAP only adds the scroll parallax.
  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.to("[data-hero-media]", {
        yPercent: 22, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-content]", {
        yPercent: -18, autoAlpha: 0, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="hero-intro relative h-[100svh] min-h-[680px] overflow-hidden bg-navy-950">
      <div data-hero-media className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0 blueprint-grid" />
        <div
          className="absolute inset-0 opacity-75 [&>svg]:h-full [&>svg]:w-full"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: elevationSvg }}
        />
        {/* Real photography replaces the drawing once /public/images/hero.jpg exists. */}
        {available.includes("/images/hero.jpg") && (
          <div data-hero-photo className="absolute inset-0">
            <Photo src="/images/hero.jpg" alt="A completed Huizar Builders residence at dusk" priority className="h-full w-full" />
          </div>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/10 to-navy-950" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_15%_85%,rgba(4,11,24,0.85),transparent),radial-gradient(45%_45%_at_88%_72%,rgba(4,11,24,0.8),transparent)]" />

      <div data-hero-content className="container-site relative z-10 flex h-full flex-col justify-end pb-12 md:pb-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h1 data-hero className="display text-display-2xl text-white">
            <Split text="Residences" />
            <br />
            <Split text="built to" offset={1} />{" "}
            <em className="italic text-azure-light"><Split text="endure." offset={3} /></em>
          </h1>

          <div className="max-w-sm lg:mb-6">
            <p data-hero-fade style={{ ["--i" as string]: 0 }} className="eyebrow mb-5 text-azure-light">{site.serviceArea}</p>
            <p data-hero-fade style={{ ["--i" as string]: 1 }} className="text-base font-light leading-relaxed text-white/75 md:text-lg">
              Custom estates and hillside homes, engineered and finished to a standard you will feel
              for generations.
            </p>
            <div data-hero-fade style={{ ["--i" as string]: 2 }} className="mt-8">
              <a href="#inquire" className="btn-light">
                Arrange a Private Consultation
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div data-hero-fade style={{ ["--i" as string]: 3 }} className="mt-12 flex items-center justify-between border-t border-white/15 pt-5 text-white/50">
          <span className="eyebrow text-[0.6rem]">Design · Build · Renovate</span>
          <span className="eyebrow flex items-center gap-3 text-[0.6rem]">
            Scroll to explore
            <span className="relative block h-8 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_2s_ease-in-out_infinite] bg-azure-light" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
