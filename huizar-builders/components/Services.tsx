"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import Photo from "./Photo";
import { services } from "@/content/site";

const MARQUEE = ["Custom Estates", "Hillside", "Design-Build", "Renovation", "Guest Houses", "Preconstruction"];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      // Two lines of oversized type that slide in opposite directions with the scroll.
      gsap.fromTo("[data-row-a]", { xPercent: 0 }, {
        xPercent: -30, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
      });
      gsap.fromTo("[data-row-b]", { xPercent: -30 }, {
        xPercent: 0, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
      });

      gsap.utils.toArray<HTMLElement>("[data-service]").forEach((row) => {
        gsap.from(row.querySelectorAll("[data-rise]"), {
          yPercent: 100, autoAlpha: 0, duration: 1.3, stagger: 0.06,
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
        gsap.from(row.querySelector("[data-rule]"), {
          scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "expo.inOut",
          scrollTrigger: { trigger: row, start: "top 92%" },
        });
      });
    });

    // Floating preview image that follows the cursor over the list.
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = preview.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
      gsap.set(el.querySelectorAll("[data-slide]"), { yPercent: (i) => i * 100 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" });
      const rTo = gsap.quickTo(el, "rotation", { duration: 0.9, ease: "power3" });
      const list = root.current!.querySelector<HTMLElement>("[data-list]")!;
      let lastX = 0;

      const move = (e: PointerEvent) => {
        const r = list.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
        const row = (e.target as HTMLElement).closest<HTMLElement>("[data-service]");
        if (row) {
          const idx = Number(row.dataset.index);
          gsap.to(el.querySelectorAll("[data-slide]"), { yPercent: (i) => (i - idx) * 100, duration: 0.8, ease: "expo.out" });
        }
      };
      const enter = () => gsap.to(el, { scale: 1, autoAlpha: 1, duration: 0.6, ease: "expo.out" });
      const leave = () => gsap.to(el, { scale: 0, autoAlpha: 0, duration: 0.5, ease: "expo.out" });
      list.addEventListener("pointermove", move);
      list.addEventListener("pointerenter", enter);
      list.addEventListener("pointerleave", leave);
      return () => {
        list.removeEventListener("pointermove", move);
        list.removeEventListener("pointerenter", enter);
        list.removeEventListener("pointerleave", leave);
      };
    });
  }, { scope: root });

  const row = MARQUEE.concat(MARQUEE);

  return (
    <section ref={root} id="services" className="relative overflow-hidden bg-white pb-32 pt-28 text-navy-900 md:pb-44 md:pt-40">
      <div aria-hidden="true" className="select-none space-y-2 whitespace-nowrap font-serif text-[15vw] leading-none md:text-[10vw]">
        <div data-row-a className="flex gap-[4vw]">
          {row.map((w, i) => (
            <span key={i} className={i % 2 ? "text-outline italic" : "text-navy-900"}>{w}<span className="text-azure-dark"> ·</span></span>
          ))}
        </div>
        <div data-row-b className="flex gap-[4vw]">
          {row.slice().reverse().map((w, i) => (
            <span key={i} className={i % 2 ? "text-navy-900" : "text-outline italic"}>{w}<span className="text-azure-dark"> ·</span></span>
          ))}
        </div>
      </div>

      <div className="container-site mt-24 md:mt-36">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="eyebrow flex items-center gap-4 text-azure-dark md:col-span-4">
            <span className="h-px w-10 bg-azure-dark" /> What We Build
          </p>
          <p className="max-w-xl text-lg leading-relaxed text-navy-900/60 md:col-span-6 md:col-start-7">
            One builder from foundation to final finish. We lead the full team, so you have one
            contract, one schedule and one person accountable for the result.
          </p>
        </div>

        <div data-list className="relative mt-16">
          <ul>
            {services.map((s, i) => (
              <li
                key={s.title}
                data-service
                data-index={i}
                className="group relative grid cursor-default gap-4 py-9 md:grid-cols-12 md:items-baseline md:py-11"
              >
                <span data-rule className="absolute inset-x-0 top-0 h-px bg-navy-900/15" />
                <span className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-navy-900 transition-transform duration-700 ease-expo group-hover:scale-y-100" />
                <div className="relative overflow-hidden md:col-span-1">
                  <span data-rise className="eyebrow block text-navy-900/40 transition-colors duration-500 group-hover:text-azure-light md:pl-4">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative overflow-hidden md:col-span-6">
                  <h3 data-rise className="font-serif text-4xl md:text-6xl">
                    <span className="inline-block transition-[transform,color] duration-700 ease-expo group-hover:translate-x-4 group-hover:text-white">
                      {s.title}
                    </span>
                  </h3>
                </div>
                <div className="relative overflow-hidden md:col-span-5">
                  <p data-rise className="leading-relaxed text-navy-900/60 transition-colors duration-500 group-hover:text-white/70 md:pr-6">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <span className="absolute inset-x-0 bottom-0 h-px bg-navy-900/15" />

          <div
            ref={preview}
            aria-hidden="true"
            className="pointer-events-none invisible absolute left-0 top-0 z-20 hidden h-[300px] w-[240px] overflow-hidden rounded-sm bg-navy-900 shadow-2xl shadow-navy-950/40 [@media(pointer:fine)]:block"
          >
            {services.map((s, i) => (
              <div key={s.title} data-slide className="absolute inset-0">
                <Photo src={`/images/service-${i + 1}.jpg`} drawing={i % 2 ? "plan" : "elevation"} className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
