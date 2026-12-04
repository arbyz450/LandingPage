"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import Lines from "./motion/Lines";
import { recognition, statement, testimonials } from "@/content/site";

/**
 * The firm's position, set large and alone on the page. Testimonials and press
 * appear only once real ones are added in content/site.ts.
 */
export default function Statement() {
  const root = useRef<HTMLDivElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => reveals(root.current!));
  }, root);

  return (
    <div ref={root} data-header="light" className="bg-white">
      <section aria-label="Our position" className="section-y">
        <div className="container-site text-center">
          <span data-rule="y" aria-hidden="true" className="mx-auto block h-12 w-px origin-top bg-navy-900/25" />
          <blockquote data-lines className="title mx-auto mt-12 max-w-5xl text-display-lg text-navy-900">
            <Lines lines={statement.lines} />
          </blockquote>
          <p data-fade data-delay="0.4" className="label mt-10 text-navy-900/60">({statement.attribution})</p>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section aria-label="Client testimonials" className="section-y border-t border-navy-900/10">
          <div className="container-site grid gap-16 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <figure key={i} data-fade>
                <blockquote className="font-serif text-display-sm text-navy-900">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8 flex flex-wrap gap-x-4">
                  <span className="label text-navy-900">{t.author}</span>
                  <span className="label text-navy-900/60">{t.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {recognition.length > 0 && (
        <section aria-label="Recognition" className="border-t border-navy-900/10 py-14">
          <ul className="container-site flex flex-wrap items-center justify-center gap-x-14 gap-y-4 text-navy-900/70">
            {recognition.map((r) => (
              <li key={r} className="tiny">{r}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
