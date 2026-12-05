"use client";
import { gsap } from "@/lib/gsap";

/**
 * [data-fade-focus]: the [data-fade] reveal of lib/reveal.ts (y 22 -> 0 and a
 * fade, 1.4s expo, at "top 92%", optional data-delay) for links, buttons and
 * blocks that contain them. It animates opacity only, never visibility:
 * autoAlpha would set visibility:hidden and take them out of the tab order
 * until they had scrolled into view. Anything focused inside one is shown at
 * once. Call it next to reveals(), inside the same reduced-motion check, and
 * return its cleanup from the matchMedia callback.
 */
export function revealFocusable(root: Element) {
  const offs: (() => void)[] = [];
  gsap.utils.toArray<HTMLElement>("[data-fade-focus]", root).forEach((el) => {
    const tween = gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 1.4,
      ease: "expo.out",
      delay: Number(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: "top 92%" },
    });
    const show = () => {
      tween.progress(1);
    };
    el.addEventListener("focusin", show);
    offs.push(() => el.removeEventListener("focusin", show));
  });
  return () => offs.forEach((off) => off());
}
