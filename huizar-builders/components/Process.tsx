"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { process } from "@/content/site";
import Split from "./motion/Split";

const SHADES = ["bg-navy-900", "bg-navy-800", "bg-navy-700", "bg-navy-600", "bg-azure-dark"];

/** Cards stick and stack; each one recedes as the next slides over it. */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.from("[data-proc-title] [data-word]", {
        yPercent: 115, stagger: 0.06, duration: 1.4,
        scrollTrigger: { trigger: "[data-proc-title]", start: "top 80%" },
      });
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card.querySelector("[data-card-inner]"), {
          scale: 0.9, filter: "brightness(0.6)", ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top 75%", end: "top 15%", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-card-num]").forEach((n) => {
        gsap.from(n, { yPercent: 40, autoAlpha: 0, duration: 1.6, scrollTrigger: { trigger: n, start: "top 85%" } });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="process" className="relative bg-mist pb-24 pt-28 text-navy-900 md:pt-40">
      <div className="container-site">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-8 flex items-center gap-4 text-azure-dark">
              <span className="h-px w-10 bg-azure-dark" /> The Process
            </p>
            <h2 data-proc-title className="display text-[14vw] md:text-[6.5vw]">
              <Split text="Clarity at" /> <em className="italic text-azure-dark"><Split text="every stage." /></em>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-navy-900/60 md:col-span-4 md:col-start-9">
            Building an estate should be exciting, not exhausting. You will always know where the
            project stands, what comes next, and what it costs.
          </p>
        </div>

        <div className="mt-20">
          {process.map((p, i) => (
            <div key={p.step} data-card className="sticky pb-6" style={{ top: `calc(12vh + ${i * 22}px)` }}>
              <div
                data-card-inner
                className={`${SHADES[i % SHADES.length]} relative grid min-h-[62vh] origin-top overflow-hidden rounded-[20px] p-8 text-white will-change-transform md:grid-cols-12 md:p-14`}
              >
                <div className="pointer-events-none absolute inset-0 opacity-50 blueprint-grid" />
                <span
                  data-card-num
                  className="display relative text-[30vw] leading-[0.8] text-white/10 md:col-span-6 md:text-[17vw]"
                >
                  {p.step}
                </span>
                <div className="relative mt-auto md:col-span-5 md:col-start-8">
                  <p className="eyebrow text-azure-light">Step {p.step} of {String(process.length).padStart(2, "0")}</p>
                  <h3 className="display mt-5 text-5xl md:text-6xl">{p.title}</h3>
                  <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-white/75">{p.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
