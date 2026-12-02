"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import Photo from "./Photo";
import Split from "./motion/Split";
import { recognition, testimonials } from "@/content/site";

/**
 * The principal's note over a slow-moving interior photograph. Testimonials and
 * press appear only once real ones are added in content/site.ts.
 */
export default function Statement() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.fromTo("[data-quote-bg]", { yPercent: -15 }, {
        yPercent: 15, ease: "none",
        scrollTrigger: { trigger: "[data-quote]", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from("[data-quote] [data-word]", {
        yPercent: 115, duration: 1.4, stagger: 0.035,
        scrollTrigger: { trigger: "[data-quote]", start: "top 60%" },
      });
      gsap.from("[data-quote-fade]", {
        autoAlpha: 0, y: 20, duration: 1.2, stagger: 0.1,
        scrollTrigger: { trigger: "[data-quote]", start: "top 55%" },
      });
    });
  }, { scope: root });

  return (
    <div ref={root}>
      <section data-quote className="relative overflow-hidden bg-navy-950 text-white">
        <div data-quote-bg className="absolute -inset-y-[15%] inset-x-0 will-change-transform">
          <Photo src="/images/interior.jpg" drawing="plan" label="Interior of a completed residence" className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-navy-950/75" />
        <div className="container-site relative flex min-h-[100svh] flex-col items-center justify-center py-32 text-center">
          <p data-quote-fade className="eyebrow text-azure-light">A note from the principal</p>
          <blockquote className="display mt-10 max-w-5xl text-[9vw] leading-[1.05] md:text-[4.6vw]">
            <Split text="“Our name is on every home we build. We build each one as if our own family" />{" "}
            <em className="italic text-azure-light"><Split text="were going to live in it.”" /></em>
          </blockquote>
          <p data-quote-fade className="eyebrow mt-12 text-white/60">Huizar Builders</p>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-white py-28 text-navy-900 md:py-36">
          <div className="container-site grid gap-16 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <figure key={i}>
                <blockquote className="font-serif text-3xl leading-snug md:text-4xl">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8">
                  <span className="eyebrow">{t.author}</span>
                  <span className="eyebrow ml-4 text-navy-900/40">{t.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {recognition.length > 0 && (
        <section className="border-y border-navy-900/10 bg-white py-12 text-navy-900">
          <div className="container-site flex flex-wrap items-center justify-center gap-x-14 gap-y-4">
            <span className="eyebrow text-navy-900/40">As featured in</span>
            {recognition.map((r) => (
              <span key={r} className="font-serif text-2xl text-navy-900/70">{r}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
