"use client";
import { Fragment, useRef } from "react";
import { gsap, useGSAP, MOTION, DESKTOP } from "@/lib/gsap";
import { commitments, stats } from "@/content/site";

const STATEMENT =
  "A home of this calibre is built once. We accept a limited number of commissions each year, so a principal of the firm is present on every one, accountable from the first site walk to the final key.";

/** Words of these indices are set in italic azure for emphasis. */
const EMPHASIS = new Set([5, 6]);

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);

    // Desktop: pin the statement and light each word in sequence.
    mm.add(DESKTOP, () => {
      gsap.fromTo("[data-fill]", { opacity: 0.12 }, {
        opacity: 1, ease: "none", stagger: 0.1,
        scrollTrigger: { trigger: "[data-pin]", start: "top top", end: "+=130%", scrub: 0.6, pin: true },
      });
    });
    // Mobile: same fill, without pinning.
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-fill]", { opacity: 0.12 }, {
        opacity: 1, ease: "none", stagger: 0.1,
        scrollTrigger: { trigger: "[data-pin]", start: "top 75%", end: "bottom 45%", scrub: 0.6 },
      });
    });

    mm.add(MOTION, () => {
      gsap.utils.toArray<HTMLElement>("[data-commit]").forEach((el, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } });
        tl.from(el.querySelector("[data-line]"), { scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "expo.inOut", delay: i * 0.1 })
          .from(el.querySelectorAll("[data-rise]"), { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.08 }, "-=1");
      });
    });
  }, { scope: root });

  const words = STATEMENT.split(" ");
  const items = stats.length > 0
    ? stats.map((s) => ({ title: s.value, body: s.label, big: true }))
    : commitments.map((c) => ({ title: c.title, body: c.body, big: false }));

  return (
    <section ref={root} id="studio" className="relative bg-white text-navy-900">
      <div data-pin className="flex min-h-[100svh] items-center">
        <div className="container-site py-28">
          <p className="eyebrow mb-10 flex items-center gap-4 text-azure-dark">
            <span className="h-px w-10 bg-azure-dark" /> The Studio
          </p>
          <p className="display max-w-[22ch] text-[9.5vw] leading-[1.02] md:text-[5.4vw]" aria-label={STATEMENT}>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span
                  data-fill
                  aria-hidden="true"
                  className={EMPHASIS.has(i) ? "italic text-azure-dark" : undefined}
                >
                  {w}
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </p>
        </div>
      </div>

      <div className="container-site grid gap-x-10 gap-y-14 pb-32 sm:grid-cols-2 lg:grid-cols-4 md:pb-44">
        {items.map((c, i) => (
          <div key={c.title} data-commit>
            <div data-line className="h-px w-full bg-navy-900/20" />
            <p data-rise className="eyebrow mt-6 text-navy-900/40">{String(i + 1).padStart(2, "0")}</p>
            <p data-rise className={`mt-4 font-serif ${c.big ? "text-6xl" : "text-3xl"}`}>{c.title}</p>
            <p data-rise className="mt-3 text-[0.95rem] leading-relaxed text-navy-900/60">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
