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

    // In-page links glide through their own handlers (scrollToId in
    // Navbar.tsx), so Lenis does not handle anchors itself.
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      syncTouch: false,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // A glide still under way must not carry over to the next page (Lenis
    // would keep easing toward its old target after the router has scrolled
    // the new page to its top). Any link followed in this tab stops it first:
    // this is Lenis's stopInertiaOnNavigate, but in the capture phase, so it
    // runs before the link's own handler, which may then start a glide of its
    // own (the footer's "/#inquire" when the form is on this page). Back and
    // Forward stop it too, before the router restores the position.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== "_self")) return;
      if (new URL(a.href, location.href).origin === location.origin) lenis.reset();
    };
    const onPop = () => lenis.reset();
    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop, true);

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop, true);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return null;
}
