"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import Split from "./motion/Split";
import { services } from "@/content/site";

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.from("[data-svc-title] [data-word]", {
        yPercent: 115, stagger: 0.05, duration: 1.4,
        scrollTrigger: { trigger: "[data-svc-title]", start: "top 80%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-service]").forEach((row) => {
        gsap.from(row.querySelector("[data-rule]"), {
          scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
        gsap.from(row.querySelectorAll("[data-rise]"), {
          y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.06,
          scrollTrigger: { trigger: row, start: "top 88%" },
        });
      });
    });
  }, root);

  return (
    <section ref={root} id="services" className="section-y relative bg-white text-navy-900">
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-8 flex items-center gap-4 text-azure-dark">
              <span className="h-px w-10 bg-azure-dark" /> What We Build
            </p>
            <h2 data-svc-title className="display text-display-lg">
              <Split text="One builder, from foundation" /> <em className="italic"><Split text="to final finish." /></em>
            </h2>
          </div>
          <p className="lede text-navy-900/60 md:col-span-4 md:col-start-9">
            We lead the full team, so you have one contract, one schedule and one person accountable
            for the result.
          </p>
        </div>

        <ul className="mt-20 md:mt-28">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-service
              className="group relative grid gap-4 py-10 md:grid-cols-12 md:items-baseline md:py-12"
            >
              <span data-rule className="absolute inset-x-0 top-0 h-px bg-navy-900/15" />
              <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-azure-dark transition-transform duration-700 ease-expo group-hover:scale-x-100" />
              <span data-rise className="eyebrow text-navy-900/40 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 data-rise className="font-serif text-display-md md:col-span-6">
                <span className="inline-block transition-transform duration-700 ease-expo group-hover:translate-x-3">{s.title}</span>
              </h3>
              <p data-rise className="leading-relaxed text-navy-900/60 md:col-span-5">{s.body}</p>
            </li>
          ))}
          <li aria-hidden="true" className="h-px bg-navy-900/15" />
        </ul>
      </div>
    </section>
  );
}
