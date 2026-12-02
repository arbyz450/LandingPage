"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import Split from "./motion/Split";
import { commitments, stats } from "@/content/site";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      // Same reveal language as every other headline: words rise into place.
      gsap.from("[data-statement] [data-word]", {
        yPercent: 115, duration: 1.4, stagger: 0.025,
        scrollTrigger: { trigger: "[data-statement]", start: "top 78%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-commit]").forEach((el, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%" } });
        tl.from(el.querySelector("[data-line]"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut", delay: i * 0.08 })
          .from(el.querySelectorAll("[data-rise]"), { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.06 }, "-=0.9");
      });
    });
  }, root);

  const items = stats.length > 0
    ? stats.map((s) => ({ title: s.value, body: s.label, big: true }))
    : commitments.map((c) => ({ title: c.title, body: c.body, big: false }));

  return (
    <section ref={root} id="studio" className="relative bg-white text-navy-900">
      <div className="container-site section-y !pb-24 md:!pb-32">
        <p className="eyebrow mb-10 flex items-center gap-4 text-azure-dark">
          <span className="h-px w-10 bg-azure-dark" /> The Studio
        </p>
        <p data-statement className="display max-w-[24ch] text-display-lg">
          <Split text="A home of this calibre is" />{" "}
          <em className="italic"><Split text="built once." /></em>{" "}
          <Split text="We accept a limited number of commissions each year, so a principal of the firm is present on every one, accountable from the first site walk to the final key." />
        </p>
      </div>

      <div className="container-site grid gap-x-10 gap-y-14 pb-28 sm:grid-cols-2 md:pb-40 lg:grid-cols-4 lg:pb-48">
        {items.map((c, i) => (
          <div key={c.title} data-commit>
            <div data-line className="h-px w-full bg-navy-900/20" />
            <p data-rise className="eyebrow mt-6 text-navy-900/40">{String(i + 1).padStart(2, "0")}</p>
            <p data-rise className={`mt-4 font-serif ${c.big ? "text-display-lg" : "text-display-sm"}`}>{c.title}</p>
            <p data-rise className="mt-3 text-[0.95rem] leading-relaxed text-navy-900/60">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
