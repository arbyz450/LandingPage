"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Lenis inertial scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
  // Recalculate scroll positions once fonts and images have settled, and again
  // only if the page height actually changes. Debounced into a single pass.
  useEffect(() => {
    // Phones resize the viewport as the address bar shows and hides; that
    // alone should not trigger a full recalculation.
    ScrollTrigger.config({ ignoreMobileResize: true });
    let timer: ReturnType<typeof setTimeout>;
    let lastHeight = document.body.scrollHeight;
    const schedule = (force = false) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const h = document.body.scrollHeight;
        if (force || h !== lastHeight) { lastHeight = h; ScrollTrigger.refresh(); }
      }, 200);
    };
    const onLoad = () => schedule(true);
    document.fonts?.ready.then(() => schedule(true));
    window.addEventListener("load", onLoad);
    const ro = new ResizeObserver(() => schedule());
    ro.observe(document.body);
    return () => { clearTimeout(timer); ro.disconnect(); window.removeEventListener("load", onLoad); };
  }, []);

  useEffect(() => {
    // Touch screens already scroll smoothly; Lenis is for wheel and trackpad.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: 0 },
      syncTouch: false,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return null;
}
