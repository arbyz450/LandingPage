"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { process, processIntro } from "@/content/site";
import Lines from "./motion/Lines";
import Photo from "./Photo";

// Two cards above, three below, set off the grid like notes pinned to a sheet.
const PLACE = [
  "lg:col-span-3 lg:col-start-1 lg:row-start-1",
  "lg:col-span-3 lg:col-start-4 lg:row-start-1 lg:mt-16",
  "lg:col-span-3 lg:col-start-1 lg:row-start-2",
  "lg:col-span-3 lg:col-start-6 lg:row-start-2 lg:mt-10",
  "lg:col-span-3 lg:col-start-9 lg:row-start-2 lg:mt-24",
];

/**
 * The delivery sequence: a drawing held still behind the plate, uncovered as
 * the page above moves on, with the five stages set over it on frosted cards
 * that arrive one after another.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      reveals(root.current!);
      // The drawing moves against the scroll, so it seems to stay put behind the plate.
      gsap.fromTo("[data-proc-bg]", { yPercent: -18 }, {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from("[data-card]", {
        y: 60, autoAlpha: 0, duration: 1.4, ease: "expo.out", stagger: 0.14,
        scrollTrigger: { trigger: "[data-cards]", start: "top 75%" },
      });
    });
  }, root);

  return (
    <section ref={root} id="process" data-header="dark" aria-labelledby="process-title" className="plate">
      <div data-proc-bg className="absolute -inset-y-[20%] inset-x-0 opacity-70 will-change-transform">
        <Photo drawing="plan" alt="" className="absolute inset-0" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,48,0.92)_0%,rgba(7,22,48,0.55)_45%,rgba(7,22,48,0.85)_100%)]" />

      <div className="container-site relative py-20 md:py-28 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-fade className="label text-azure-light">({processIntro.label})</p>
            <h2 id="process-title" data-lines className="title mt-8 text-display-lg">
              <Lines lines={processIntro.lines} />
            </h2>
          </div>
          <p data-fade data-delay="0.2" className="max-w-sm self-end text-[0.95rem] leading-[1.75] text-white/75 lg:col-span-3 lg:col-start-10">
            {processIntro.body}
          </p>
        </div>

        <ol data-cards className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-8">
          {process.map((p, i) => (
            <li key={p.step} data-card className={`${PLACE[i] ?? ""}`}>
              <div className="notched flex min-h-[15rem] flex-col justify-between bg-white/[0.08] p-6 ring-1 ring-inset ring-white/10 md:backdrop-blur-md lg:min-h-[17rem]">
                <h3 className="title text-display-sm leading-tight">
                  {p.title.split(" & ").map((part, k, all) => (
                    <span key={k} className={k === all.length - 1 && all.length > 1 ? "italic" : ""}>{part}{k < all.length - 1 ? " & " : ""}</span>
                  ))}
                </h3>
                <p className="mt-6 text-[0.88rem] leading-relaxed text-white/75">{p.body}</p>
              </div>
              <p className="label mt-3 text-center text-white/60">({i + 1})</p>
            </li>
          ))}
        </ol>

        <p className="tiny mt-12 text-white/55">Every project is scheduled individually. Stages overlap; none is skipped.</p>
      </div>
    </section>
  );
}
