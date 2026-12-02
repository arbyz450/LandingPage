"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Split from "./motion/Split";
import Magnetic from "./motion/Magnetic";
import { onReady } from "./Preloader";
import { site } from "@/content/site";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      // Initial states, held until the preloader lifts.
      gsap.set(root.current!.querySelectorAll(".d"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(root.current!.querySelectorAll(".t"), { autoAlpha: 0 });
      gsap.set("[data-hero] [data-word]", { yPercent: 115 });
      gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 24 });
      gsap.set("[data-hero-photo]", { scale: 1.25 });

      const intro = gsap.timeline({ paused: true });
      intro
        .to(".d", { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut", stagger: { each: 0.012, from: "random" } }, 0)
        .to(".t", { autoAlpha: 1, duration: 1.2, stagger: 0.08, ease: "power1.out" }, 1.2)
        .to("[data-hero-photo]", { scale: 1.08, duration: 2.6, ease: "expo.out" }, 0)
        .to("[data-hero] [data-word]", { yPercent: 0, duration: 1.6, stagger: 0.08 }, 0.15)
        .to("[data-hero-fade]", { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.1 }, 0.7);
      const off = onReady(() => intro.play());

      // Scroll: drawing and photo drift slower than the page; headline lifts away.
      gsap.to("[data-hero-media]", {
        yPercent: 22, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-content]", {
        yPercent: -18, autoAlpha: 0, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
      });
      return off;
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[680px] overflow-hidden bg-navy-950">
      <div data-hero-media className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0 blueprint-grid" />
        <div
          className="absolute inset-0 opacity-75 [&>svg]:h-full [&>svg]:w-full"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: elevationSvg }}
        />
        {/* Real photography sits above the drawing once /public/images/hero.jpg exists. */}
        <div
          data-hero-photo
          role="img"
          aria-label="A completed Huizar Builders residence at dusk"
          className="photo absolute inset-0"
          style={{ backgroundImage: "url(/images/hero.jpg)" }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/10 to-navy-950" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_15%_85%,rgba(4,11,24,0.85),transparent),radial-gradient(45%_45%_at_88%_72%,rgba(4,11,24,0.8),transparent)]" />

      <div data-hero-content className="container-site relative z-10 flex h-full flex-col justify-end pb-12 md:pb-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h1 data-hero className="display text-[17vw] text-white sm:text-[14vw] lg:text-[10.5vw]">
            <Split text="Residences" />
            <br />
            <span className="text-azure-light"><Split text="built to" /></span>{" "}
            <em className="italic"><Split text="endure." /></em>
          </h1>

          <div className="max-w-sm lg:mb-6">
            <p data-hero-fade className="eyebrow mb-5 text-azure-light">{site.serviceArea}</p>
            <p data-hero-fade className="text-base font-light leading-relaxed text-white/75 md:text-lg">
              Custom estates and hillside homes, engineered and finished to a standard you will feel
              for generations.
            </p>
            <div data-hero-fade className="mt-8">
              <Magnetic>
                <a href="#inquire" className="btn-light">
                  Arrange a Private Consultation
                  <span aria-hidden="true">→</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div data-hero-fade className="mt-12 flex items-center justify-between border-t border-white/15 pt-5 text-white/50">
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
