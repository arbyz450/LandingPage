"use client";
import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.4 });
  gsap.config({ nullTargetWarn: false });
}

export { gsap, ScrollTrigger, useGSAP };

/** Matches desktop-class devices where heavier scroll choreography is appropriate. */
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
/** Large screens, where sections may pin and stack. */
export const LARGE = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";


/**
 * Like useGSAP, but lazy: a section's animations are built only when it comes
 * within about a screen of the viewport, in idle time, so nothing below the
 * fold costs anything on first load. Everything is reverted on unmount.
 * (Triggers are measured on creation; layout changes are handled globally in
 * SmoothScroll, so no page-wide refresh is needed here.)
 */
export function useDeferredGSAP(setup: () => void, scope: RefObject<HTMLElement>) {
  useEffect(() => {
    let ctx: gsap.Context | undefined;
    let io: IntersectionObserver | undefined;
    const run = () => { if (!ctx) ctx = gsap.context(setup, scope.current ?? undefined); };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const watch = () => {
      const el = scope.current;
      if (!el || !("IntersectionObserver" in window)) return run();
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io?.disconnect();
        run();
      }, { rootMargin: "120% 0px 120% 0px" });
      io.observe(el);
    };
    const id = w.requestIdleCallback ? w.requestIdleCallback(watch, { timeout: 1500 }) : window.setTimeout(watch, 50);
    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else clearTimeout(id);
      io?.disconnect();
      ctx?.revert();
    };
    // Setup runs once per mount by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
