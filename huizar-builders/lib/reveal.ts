"use client";
import { gsap } from "./gsap";

const delay = (el: Element) => Number((el as HTMLElement).dataset.delay || 0);

/**
 * The site's shared scroll choreography. Call it inside a component's GSAP
 * context, within a reduced-motion check, with the component's root element,
 * and return its cleanup from the matchMedia callback:
 *
 *   mm.add(MOTION, () => reveals(el));
 *
 *   [data-lines]   heading lines rise out of their masks, one after another
 *   [data-fade]    text, links and buttons rise in (optional data-delay, in seconds)
 *   [data-wipe]    a figure is uncovered from its bottom edge upward
 *   [data-strip]   a figure grows from a thin strip at its foot to full height
 *   [data-img]     inside a wipe or strip: the image settles from a slight zoom and drifts
 *   [data-rule]    hairlines draw across (data-rule="y": downward)
 *   [data-count]   numerals count up from zero (words are left as they are)
 *
 * Keyboard safe: fades animate opacity only (never visibility), so links and
 * buttons stay in the tab order before they are revealed, and any reveal that
 * focus lands on, inside or around finishes at once, so a focused control is
 * never invisible or clipped.
 */
export function reveals(root: Element): () => void {
  const q = gsap.utils.selector(root);
  const once: [Element, gsap.core.Animation][] = [];

  q("[data-lines]").forEach((el: Element) => {
    once.push([el, gsap.from(el.querySelectorAll("[data-line]"), {
      yPercent: 112, duration: 1.5, stagger: 0.12, ease: "expo.out", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 88%" },
    })]);
  });

  q("[data-fade]").forEach((el: Element) => {
    once.push([el, gsap.from(el, {
      y: 22, opacity: 0, duration: 1.4, ease: "expo.out", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 92%" },
    })]);
  });

  q("[data-wipe], [data-strip]").forEach((el: Element) => {
    const strip = el.hasAttribute("data-strip");
    once.push([el, gsap.fromTo(el, { clipPath: strip ? "inset(88% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }, {
      clipPath: "inset(0% 0% 0% 0%)", duration: strip ? 1.9 : 1.7, ease: "expo.inOut", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 75%" },
    })]);
    const img = el.querySelector("[data-img]");
    if (img) {
      gsap.fromTo(img, { yPercent: -5, scale: 1.16 }, {
        yPercent: 5, scale: 1.04, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  });

  q("[data-rule]").forEach((el: Element) => {
    const axis = (el as HTMLElement).dataset.rule === "y" ? "scaleY" : "scaleX";
    gsap.fromTo(el, { [axis]: 0 }, {
      [axis]: 1, duration: 1.6, ease: "expo.inOut", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 92%" },
    });
  });

  q("[data-count]").forEach((el: Element) => {
    const match = el.textContent?.match(/^(\d+)(.*)$/);
    if (!match) return;
    const [, digits, suffix] = match;
    const state = { v: 0 };
    gsap.to(state, {
      v: Number(digits), duration: 2, ease: "expo.out", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 88%" },
      onStart: () => { el.textContent = `0${suffix}`; },
      onUpdate: () => { el.textContent = `${Math.round(state.v)}${suffix}`; },
    });
  });

  const show = (target: EventTarget | null) => {
    if (!(target instanceof Element)) return;
    once.forEach(([el, tween]) => {
      if (tween.progress() < 1 && (el.contains(target) || target.contains(el))) tween.progress(1);
    });
  };
  const onFocus = (e: Event) => show(e.target);
  // Sections are set up lazily: keyboard focus may have arrived first.
  if (root.contains(document.activeElement)) show(document.activeElement);
  root.addEventListener("focusin", onFocus);
  return () => root.removeEventListener("focusin", onFocus);
}
