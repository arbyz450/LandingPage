"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { process, processIntro } from "@/content/site";
import Split from "./motion/Split";

// Where each stage sits on an illustrative twelve-unit timeline. Stages
// overlap, as they do on a real job; no durations are implied.
const SPANS: [number, number][] = [[0, 2.5], [1.5, 5], [3.5, 7], [6, 11], [10.2, 12]];
const TICKS = Array.from({ length: 13 }, (_, i) => i);

/** The delivery sequence drawn as a schedule: bars extend as the chart scrolls by. */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.from("[data-proc-title] [data-word]", {
        yPercent: 110, stagger: 0.05, duration: 1.4,
        scrollTrigger: { trigger: "[data-proc-title]", start: "top 80%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        gsap.fromTo(row.querySelector("[data-bar]"), { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: row, start: "top 85%", end: "top 45%", scrub: 0.6 },
        });
        gsap.from(row.querySelectorAll("[data-row-fade]"), {
          y: 20, autoAlpha: 0, duration: 1.1, stagger: 0.06,
          scrollTrigger: { trigger: row, start: "top 85%" },
        });
      });
      // A "today" line sweeps across the schedule over the length of the chart.
      gsap.fromTo("[data-now]", { left: "0%" }, {
        left: "100%", ease: "none",
        scrollTrigger: { trigger: "[data-chart]", start: "top 60%", end: "bottom 40%", scrub: 0.6 },
      });
    });
  }, root);

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="section-y bg-white">
      <div className="container-site">
        <header className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="kicker text-cobalt">{processIntro.kicker}</p>
            <h2 id="process-title" data-proc-title className="display mt-5 text-display-lg text-navy-900">
              <Split text={processIntro.title} />
            </h2>
          </div>
          <p className="body-copy self-end lg:col-span-5 lg:col-start-8">{processIntro.body}</p>
        </header>

        <div data-chart className="relative mt-16 md:mt-20">
          {/* Column scale (desktop) */}
          <div aria-hidden="true" className="hidden grid-cols-12 gap-x-10 border-b border-navy-900 pb-3 lg:grid">
            <span className="kicker-sm col-span-4 text-ink/75">Stage</span>
            <span className="kicker-sm col-span-8 flex justify-between text-ink/75">
              <span>Start</span><span>Sequence (illustrative)</span><span>Handover</span>
            </span>
          </div>

          <ol>
            {process.map((p, i) => {
              const [a, b] = SPANS[i] ?? [0, 12];
              return (
                <li key={p.step} data-row className="grid gap-x-10 gap-y-5 border-b border-rule py-8 lg:grid-cols-12 lg:py-10">
                  <div className="lg:col-span-4">
                    <p data-row-fade className="flex items-baseline gap-4">
                      <span className="kicker-sm text-cobalt">{p.step}</span>
                      <span className="display text-display-sm text-navy-900">{p.title}</span>
                    </p>
                    <p data-row-fade className="body-copy mt-3 text-[0.95rem]">{p.body}</p>
                  </div>
                  <div className="relative h-8 lg:col-span-8 lg:h-auto" aria-hidden="true">
                    {/* faint vertical grid */}
                    <div className="absolute inset-0 flex justify-between">
                      {TICKS.map((t) => <span key={t} className="h-full w-px bg-navy-900/[0.07]" />)}
                    </div>
                    <div
                      data-bar
                      className="absolute top-1/2 h-3 origin-left -translate-y-1/2 bg-cobalt"
                      style={{ left: `${(a / 12) * 100}%`, width: `${((b - a) / 12) * 100}%` }}
                    >
                      <span className="absolute -top-6 left-0 kicker-sm whitespace-nowrap text-[0.58rem] text-cobalt">{p.step}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* The sweeping "today" line spans the chart columns on desktop. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[calc((100%_-_2.5rem_*_11)_/_12_*_8_+_2.5rem_*_7)] lg:block">
            <div data-now className="absolute inset-y-0 w-px bg-azure-dark/60">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-azure-dark" />
            </div>
          </div>
        </div>

        <p className="fig mt-6">Every project is scheduled individually. The chart shows the order and overlap of stages, not their length.</p>
      </div>
    </section>
  );
}
