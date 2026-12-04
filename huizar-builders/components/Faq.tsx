"use client";
import { useId, useRef, useState } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import Lines from "./motion/Lines";

type Item = { q: string; a: string };

/** An accessible accordion; each answer opens to its natural height. */
export default function Faq({ items, title, id = "faq" }: { items: Item[]; title: string[]; id?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => reveals(root.current!));
  }, root);

  return (
    <section ref={root} id={id} data-header="light" aria-labelledby={`${base}-title`} className="section-y bg-white">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p data-fade className="label text-navy-900/60">(Questions)</p>
          <h2 id={`${base}-title`} data-lines className="title mt-8 max-w-md text-display-md text-navy-900">
            <Lines lines={title} />
          </h2>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-fade className="relative">
                <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
                <h3>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start justify-between gap-8 py-7 text-left"
                  >
                    <span className="font-serif text-[1.15rem] leading-snug text-navy-900 md:text-[1.3rem]">{f.q}</span>
                    <span aria-hidden="true" className="relative mt-2 block h-3 w-3 shrink-0">
                      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-navy-900" />
                      <span className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-navy-900 transition-transform duration-500 ease-expo ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`} className="acc" data-open={isOpen}>
                  <div>
                    <p className="body-copy max-w-2xl pb-8">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
          <li aria-hidden="true" className="h-px bg-navy-900/15" />
        </ul>
      </div>
    </section>
  );
}
