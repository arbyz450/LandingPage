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


let refreshTimer: ReturnType<typeof setTimeout> | undefined;
/** Coalesces many setup calls into a single ScrollTrigger.refresh(). */
function scheduleRefresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
}

/**
 * Like useGSAP, but builds the animations in idle time after the page has
 * loaded, one section per task, so below-the-fold effects never block the
 * first interaction. Everything is reverted on unmount.
 */
export function useDeferredGSAP(setup: () => void, scope: RefObject<HTMLElement>) {
  useEffect(() => {
    let ctx: gsap.Context | undefined;
    const run = () => {
      ctx = gsap.context(setup, scope.current ?? undefined);
      scheduleRefresh();
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const id = w.requestIdleCallback ? w.requestIdleCallback(run, { timeout: 1200 }) : window.setTimeout(run, 50);
    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else clearTimeout(id);
      ctx?.revert();
    };
    // Setup runs once per mount by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
