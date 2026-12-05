"use client";
import { useRef, useState } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import Lines from "./motion/Lines";
import { recognition, statement, testimonials } from "@/content/site";
import { scrollToId } from "./Navbar";

/**
 * A short chapter band between two media moments: the firm's position in one
 * centred serif statement. Testimonials and recognition appear only once real
 * ones are added in content/site.ts; nothing is invented.
 */
export default function Statement() {
  const root = useRef<HTMLDivElement>(null);

  useDeferredGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => reveals(el));
  }, root);

  return (
    <div ref={root} data-header="light" className="bg-white">
      <section aria-label="Our position" className="py-28 md:py-40">
        <div className="container-site text-center">
          <span data-rule="y" aria-hidden="true" className="mx-auto block h-12 w-px origin-top bg-navy-900/25" />
          <figure className="mt-12">
            <blockquote data-lines className="title mx-auto max-w-[64rem] text-balance text-display-lg text-navy-900">
              <Lines lines={statement.lines} />
            </blockquote>
            <span data-rule aria-hidden="true" className="hair" />
            <figcaption data-fade data-delay="0.4" className="label text-ink-3">({statement.attribution})</figcaption>
          </figure>
          <a
            data-fade
            data-delay="0.4"
            href="#process"
            onClick={(e) => { e.preventDefault(); scrollToId("#process"); }}
            className="link-caps group mt-6"
          >
            How we work
            {/* An inline-block inside the flex item: the underline runs under the words only. */}
            <span aria-hidden="true"><span className="inline-block transition-transform duration-500 ease-expo group-hover:translate-x-1">→</span></span>
          </a>
        </div>
      </section>

      {testimonials.length > 0 && <Testimonials />}

      {recognition.length > 0 && (
        <section aria-label="Recognition" className="border-t border-rule py-14">
          <ul className="container-site flex flex-wrap items-center justify-center gap-x-14 gap-y-4">
            {recognition.map((r) => (
              <li key={r} data-fade className="spec">{r}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/**
 * Real client quotes, one at a time, chosen with (1)…(n). No autoplay
 * (WCAG 2.2.2); the quotes share one grid cell and crossfade, so the band
 * never changes height. Every quote stays in the server HTML.
 */
function Testimonials() {
  const [active, setActive] = useState(0);
  const many = testimonials.length > 1;

  return (
    <section aria-label="Client testimonials" className="border-t border-rule py-28">
      <div data-fade className="container-site text-center">
        <div className="grid" aria-live={many ? "polite" : undefined}>
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className={`[grid-area:1/1] transition-[opacity,visibility] duration-500 ease-expo ${
                i === active ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <blockquote className="quote mx-auto max-w-[46rem] text-navy-900">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-8 flex flex-col items-center gap-3">
                <span className="caps text-navy-900">{t.author}</span>
                {t.context && <span className="spec">{t.context}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        {many && (
          <div role="group" aria-label="Testimonials" className="mt-10 flex justify-center gap-1">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Testimonial ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => setActive(i)}
                className={`label inline-flex h-11 w-11 items-center justify-center transition-colors duration-500 ease-expo hover:text-navy-900 ${
                  i === active ? "text-navy-900" : "text-ink-3"
                }`}
              >
                ({i + 1})
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
