"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

declare global {
  interface Window { __huizarReady?: boolean }
}

/** Signals the hero that the intro can play. */
function announceReady() {
  window.__huizarReady = true;
  window.dispatchEvent(new Event("huizar:ready"));
}

/**
 * Opening sequence: the wordmark rises while a counter runs to 100, then the
 * panel lifts away like a curtain. Shortened on repeat visits in a session.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("huizar:intro") === "1";
    sessionStorage.setItem("huizar:intro", "1");

    if (reduce || seen) {
      gsap.to(el, {
        autoAlpha: 0, duration: reduce ? 0.2 : 0.6, ease: "power2.out",
        onStart: announceReady,
      });
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from("[data-letter]", { yPercent: 110, duration: 1.4, stagger: 0.06 }, 0.1)
      .from("[data-sub]", { autoAlpha: 0, y: 10, duration: 1 }, 0.6)
      .to(counter, {
        v: 100, duration: 1.9, ease: "power2.inOut",
        onUpdate: () => { if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0"); },
      }, 0)
      .to("[data-bar]", { scaleX: 1, duration: 1.9, ease: "power2.inOut" }, 0)
      .to("[data-letter]", { yPercent: -110, duration: 0.9, stagger: 0.03, ease: "expo.in" }, 2.0)
      .to("[data-sub], [data-count], [data-bar]", { autoAlpha: 0, duration: 0.4 }, 2.1)
      .add(announceReady, 2.55)
      .to(el, { yPercent: -100, duration: 1.3, ease: "expo.inOut" }, 2.45)
      .set(el, { display: "none" });
  }, { scope: root });

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader fixed inset-0 z-[90] flex flex-col items-center justify-center bg-navy-950 text-white"
    >
      <div className="flex overflow-hidden font-serif text-[16vw] leading-[0.9] tracking-[0.04em] md:text-[9vw]">
        {"HUIZAR".split("").map((l, i) => (
          <span key={i} data-letter className="inline-block">{l}</span>
        ))}
      </div>
      <p data-sub className="eyebrow mt-6 text-azure-light">Builders · Est. Southern California</p>

      <div className="absolute bottom-10 left-6 right-6 flex items-end justify-between md:left-12 md:right-12">
        <div className="h-px w-1/3 bg-white/10">
          <div data-bar className="h-px origin-left scale-x-0 bg-azure-light" />
        </div>
        <span data-count className="font-serif text-6xl tabular-nums md:text-8xl">
          <span ref={count}>000</span>
        </span>
      </div>
    </div>
  );
}

/** Runs `fn` once the preloader has finished (or immediately if it already has). */
export function onReady(fn: () => void) {
  if (window.__huizarReady) { fn(); return () => {}; }
  const handler = () => fn();
  window.addEventListener("huizar:ready", handler, { once: true });
  return () => window.removeEventListener("huizar:ready", handler);
}
