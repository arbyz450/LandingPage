"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { studio } from "@/content/site";
import Split from "./motion/Split";
import Photo, { hasPhoto } from "./Photo";
import { scrollToId } from "./Navbar";

/** The firm in brief: editorial text on the grid, a drawing that runs off the page. */
export default function Studio() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.from("[data-studio-title] [data-word]", {
        yPercent: 110, stagger: 0.05, duration: 1.4,
        scrollTrigger: { trigger: "[data-studio-title]", start: "top 80%" },
      });
      gsap.from("[data-studio-fade]", {
        y: 24, autoAlpha: 0, stagger: 0.08, duration: 1.2,
        scrollTrigger: { trigger: "[data-studio-title]", start: "top 70%" },
      });
      gsap.fromTo("[data-studio-clip]", { clipPath: "inset(0% 0% 0% 100%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut",
        scrollTrigger: { trigger: "[data-studio-clip]", start: "top 75%" },
      });
      gsap.fromTo("[data-studio-img]", { yPercent: -8, scale: 1.15 }, {
        yPercent: 8, scale: 1.02, ease: "none",
        scrollTrigger: { trigger: "[data-studio-clip]", start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }, root);

  return (
    <section ref={root} id="studio" aria-labelledby="studio-title" className="section-y overflow-hidden bg-white">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p data-studio-fade className="kicker text-cobalt">{studio.kicker}</p>
          <h2 id="studio-title" data-studio-title className="display mt-5 text-display-lg text-navy-900">
            <Split text={studio.title} />
          </h2>
          <div className="mt-8 space-y-5">
            {studio.body.map((p, i) => (
              <p key={i} data-studio-fade className="body-copy">{p}</p>
            ))}
          </div>
          <a
            data-studio-fade
            href="#process"
            onClick={(e) => { e.preventDefault(); scrollToId("#process"); }}
            className="arrow-link mt-10"
          >
            How we work <span aria-hidden="true" className="text-cobalt">→</span>
          </a>
        </div>

        <figure className="bleed-right lg:col-span-7 lg:col-start-6">
          <div data-studio-clip className="relative aspect-[4/3] overflow-hidden bg-navy-900 lg:aspect-[16/11]">
            <div data-studio-img className="absolute inset-0 will-change-transform">
              <Photo src={studio.image} drawing="section" alt={studio.imageAlt} sizes="(min-width: 1024px) 60vw, 100vw" className="absolute inset-0" />
            </div>
          </div>
          <figcaption className="fig mt-4 flex justify-between gap-6 pr-6 lg:pr-12">
            <span>Fig. 01</span>
            <span>{hasPhoto(studio.image, studio.imageAlt) ? studio.photoCaption : `Illustrative drawing · ${studio.caption}`}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
