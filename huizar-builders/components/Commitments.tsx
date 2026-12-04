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
 */
export default function Commitments() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => reveals(root.current!));
  }, root);

  return (
    <section ref={root} data-header="light" aria-labelledby="commitments-title" className="section-y overflow-hidden bg-white">
      <div className="container-site">
        <h2 id="commitments-title" data-fade className="label text-navy-900/60">({pledgesIntro.title})</h2>
        <ul className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          {pledges.map((p, i) => (
            <li key={p.label} className={`${PLACE[i] ?? ""} ${i % 2 ? "max-lg:ml-auto max-lg:text-right" : ""}`}>
              <p data-lines data-delay={0.15 * (i % 2)} className="display text-[clamp(3.2rem,6.4vw,6.4rem)] leading-[0.95] tracking-[-0.02em] text-navy-900">
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <span data-line data-count className="block">{p.value}</span>
                </span>
              </p>
              <div data-fade data-delay={0.3 + 0.15 * (i % 2)} className={`mt-5 max-w-[17rem] ${i % 2 ? "max-lg:ml-auto" : ""}`}>
                <p className="label text-navy-900">({p.label})</p>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-navy-900/70">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
