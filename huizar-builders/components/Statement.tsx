"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import Photo from "./Photo";
import Split from "./motion/Split";
import { recognition, statement, testimonials } from "@/content/site";

/**
 * The firm's position, set large over a slow-moving drawing. Testimonials and
 * press appear only once real ones are added in content/site.ts.
 */
export default function Statement() {
  const root = useRef<HTMLDivElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.fromTo("[data-quote-bg]", { yPercent: -12 }, {
        yPercent: 12, ease: "none",
        scrollTrigger: { trigger: "[data-quote]", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from("[data-quote] [data-word]", {
        yPercent: 110, duration: 1.3, stagger: 0.03,
        scrollTrigger: { trigger: "[data-quote]", start: "top 60%" },
      });
      gsap.from("[data-quote-fade]", {
        autoAlpha: 0, y: 20, duration: 1.2, stagger: 0.1,
        scrollTrigger: { trigger: "[data-quote]", start: "top 55%" },
      });
    });
  }, root);

  return (
    <div ref={root}>
      <section data-quote aria-label="Our position" className="relative overflow-hidden bg-navy-900 text-white">
        <div data-quote-bg className="absolute -inset-y-[12%] inset-x-0 opacity-70 will-change-transform">
          <Photo src="/images/interior.jpg" drawing="plan" alt="The lobby of a completed office building" className="absolute inset-0" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,22,48,0.94)_0%,rgba(11,58,120,0.82)_100%)]" />
        <div className="container-site section-y relative grid min-h-[80svh] content-center gap-10 lg:grid-cols-12">
          <p data-quote-fade className="kicker text-azure-light lg:col-span-3">{statement.kicker}</p>
          <div className="lg:col-span-9">
            <blockquote className="display text-display-lg">
              <Split text={statement.quote} />
            </blockquote>
            <p data-quote-fade className="kicker-sm mt-10 text-white/70">{statement.attribution}</p>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section aria-label="Client testimonials" className="section-y bg-white text-navy-900">
          <div className="container-site grid gap-16 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <figure key={i}>
                <blockquote className="font-serif text-display-sm">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8">
                  <span className="kicker-sm">{t.author}</span>
                  <span className="kicker-sm ml-4 text-ink/75">{t.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {recognition.length > 0 && (
        <section aria-label="Recognition" className="border-t border-rule bg-white py-14">
          <ul className="container-site flex flex-wrap items-center justify-center gap-x-14 gap-y-4 text-ink/75">
            {recognition.map((r) => (
              <li key={r} className="kicker-sm">{r}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
