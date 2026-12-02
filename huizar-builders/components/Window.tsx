"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import Photo from "./Photo";

/**
 * A framed image in the centre of the screen opens to full bleed as you
 * scroll, pushing the two halves of the headline apart.
 */
export default function Window() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=160%", scrub: 0.8, pin: true },
      });
      tl.fromTo("[data-frame]",
          { clipPath: "inset(24% 32% 24% 32% round 18px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0)
        .fromTo("[data-frame-img]", { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
        .to("[data-left]", { xPercent: -120, autoAlpha: 0, duration: 0.7 }, 0)
        .to("[data-right]", { xPercent: 120, autoAlpha: 0, duration: 0.7 }, 0)
        .from("[data-caption] > *", { y: 50, autoAlpha: 0, stagger: 0.08, duration: 0.35 }, 0.7);
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-white text-navy-900">
      <div data-frame className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0)" }}>
        <div data-frame-img className="absolute inset-0 will-change-transform">
          <Photo src="/images/window.jpg" drawing="elevation" label="Exterior of a hillside residence" className="absolute inset-0" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center motion-reduce:hidden">
        <div className="display flex w-full justify-between px-6 text-[13vw] md:px-12 md:text-[8.5vw]">
          <span data-left>Every</span>
          <span data-right className="italic text-azure-dark">detail.</span>
        </div>
      </div>

      <div data-caption className="container-site absolute inset-x-0 bottom-0 pb-14 text-white md:pb-20">
        <p className="eyebrow text-azure-light">Seen and unseen</p>
        <p className="display mt-5 max-w-3xl text-4xl md:text-6xl">
          From caissons to cabinetry, one standard runs through the entire house.
        </p>
      </div>
    </section>
  );
}
