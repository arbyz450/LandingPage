"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { pledges, pledgesIntro } from "@/content/site";

// Where each word sits on the twelve-column grid: a loose staircase.
const PLACE = [
  "lg:col-span-4 lg:col-start-1 lg:row-start-2",
  "lg:col-span-3 lg:col-start-6 lg:row-start-1",
  "lg:col-span-4 lg:col-start-9 lg:row-start-1",
  "lg:col-span-4 lg:col-start-4 lg:row-start-3",
];

/**
 * Four commitments, set very large in a staircase and appearing in turn.
 * They are words, not statistics; a numeral, if one is ever used, counts up.
 * Below 1024px they run in one column, every other one set to the right.
 */
export default function Commitments() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => reveals(el));
  }, root);

  return (
    <section ref={root} data-header="light" aria-labelledby="commitments-title" className="section-y overflow-hidden bg-white">
      <div className="container-site">
        <h2 id="commitments-title" data-fade className="label text-ink-3">({pledgesIntro.title})</h2>
        <span data-rule aria-hidden="true" className="hair-left mb-0" />
        <ul className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          {pledges.map((p, i) => {
            // Odd items: set right below 1024px, and a beat later, so the staircase fills in sequence.
            const odd = i % 2 === 1;
            const beat = odd ? 15 : 0; // hundredths of a second (exact decimals in the markup)
            return (
              <li key={p.label} className={`${PLACE[i] ?? "lg:col-span-4"} ${odd ? "max-lg:ml-auto max-lg:text-right" : ""}`}>
                <p data-lines data-delay={beat / 100} className="display text-figure text-navy-900">
                  <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                    <span data-line data-count className="block">{p.value}</span>
                  </span>
                </p>
                <span
                  data-rule
                  data-delay={(25 + beat) / 100}
                  aria-hidden="true"
                  className={`hair-left mb-0 mt-4 w-20 ${
                    odd ? "max-lg:ml-auto max-lg:origin-right max-lg:bg-[linear-gradient(270deg,var(--hair)_0%,transparent_100%)]" : ""
                  }`}
                />
                <div data-fade data-delay={(30 + beat) / 100} className={`mt-5 max-w-[17rem] ${odd ? "max-lg:ml-auto" : ""}`}>
                  <p className="label leading-[1.4] text-navy-900">({p.label})</p>
                  <p className="small mt-3">{p.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
