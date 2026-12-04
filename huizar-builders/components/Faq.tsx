"use client";
import { useId, useState } from "react";

type Item = { q: string; a: string };

/** An accessible accordion; each answer opens to its natural height. */
export default function Faq({ items, title, id = "faq", tone = "white" }: { items: Item[]; title: string; id?: string; tone?: "white" | "mist" }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <section id={id} aria-labelledby={`${base}-title`} className={`section-y ${tone === "mist" ? "bg-mist" : "bg-white"}`}>
      <div className="container-site grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker text-cobalt">Questions</p>
          <h2 id={`${base}-title`} className="kicker mt-4 max-w-sm text-[1.15rem] leading-snug text-navy-900 md:text-[1.35rem]">
            {title}
          </h2>
        </div>
        <ul className="border-t border-navy-900/20 lg:col-span-8">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-navy-900/20">
                <h3>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start gap-5 py-6 text-left"
                  >
                    <span aria-hidden="true" className={`mt-[0.45em] block h-0 w-0 shrink-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-navy-900/60 transition-transform duration-500 ease-expo ${isOpen ? "rotate-90" : ""}`} />
                    <span className={`text-[1.05rem] font-bold leading-snug transition-colors md:text-[1.12rem] ${isOpen ? "text-cobalt" : "text-navy-900 group-hover:text-cobalt"}`} style={{ fontStretch: "104%" }}>
                      {f.q}
                    </span>
                  </button>
                </h3>
                <div id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`} className="acc" data-open={isOpen}>
                  <div>
                    <p className="body-copy max-w-3xl pb-8 pl-[1.9rem]">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
