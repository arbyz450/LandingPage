"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Lenis inertial scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
  // Recalculate every scroll position once web fonts load or the page height
  // changes; otherwise triggers further down the page fire in the wrong place.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let lastHeight = 0;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const h = document.body.scrollHeight;
        if (h !== lastHeight) { lastHeight = h; ScrollTrigger.refresh(); }
      }, 150);
    };
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener("load", refresh);
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    return () => { clearTimeout(timer); ro.disconnect(); window.removeEventListener("load", refresh); };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.25,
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
