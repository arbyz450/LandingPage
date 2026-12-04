"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { pledges } from "@/content/site";

/** "By the numbers": how the firm works, stated as commitments rather than claims. */
export default function Numbers() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.fromTo("[data-num-rule]", { scaleY: 0 }, {
        scaleY: 1, duration: 1.4, stagger: 0.12, ease: "expo.inOut",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from("[data-num-item]", {
        y: 30, autoAlpha: 0, duration: 1.3, stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      // Count numeric figures up from zero; words ("Weekly") simply fade in.
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const match = el.textContent?.match(/^(\d+)(.*)$/);
        if (!match) return;
        const target = Number(match[1]);
        const suffix = match[2];
        const state = { v: 0 };
        gsap.to(state, {
          v: target, duration: 1.8, ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
          onStart: () => { el.textContent = `0${suffix}`; },
          onUpdate: () => { el.textContent = `${Math.round(state.v)}${suffix}`; },
        });
      });
    });
  }, root);

  return (
    <section ref={root} aria-labelledby="numbers-title" className="border-y border-rule bg-mist py-20 md:py-28">
      <div className="container-site text-center">
        <p className="kicker text-navy-900">How we work</p>
        <h2 id="numbers-title" className="display mt-2 text-display-md text-navy-900">By the Numbers</h2>
        <ul className="mt-14 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {pledges.map((p, i) => (
            <li key={p.label} className="relative px-6 lg:px-10">
              {i > 0 && <span data-num-rule aria-hidden="true" className="absolute left-0 top-0 hidden h-full w-px origin-top bg-navy-900/15 lg:block" />}
              <div data-num-item>
                <p data-count className="display text-[clamp(3rem,4.6vw,4.5rem)] leading-none text-navy-900">{p.value}</p>
                <p className="kicker-sm mt-5 text-navy-900">{p.label}</p>
                <p className="mx-auto mt-3 max-w-[16rem] text-[0.95rem] leading-relaxed text-ink/70">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
