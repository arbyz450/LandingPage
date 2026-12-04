"use client";
import { gsap } from "./gsap";

const delay = (el: Element) => Number((el as HTMLElement).dataset.delay || 0);

/**
 * The site's shared scroll choreography. Call it inside a component's GSAP
 * context, within a reduced-motion check, with the component's root element:
 *
 *   [data-lines]   heading lines rise out of their masks, one after another
 *   [data-fade]    text and buttons rise in (optional data-delay, in seconds)
 *   [data-wipe]    a figure is uncovered from its bottom edge upward
 *   [data-strip]   a figure grows from a thin strip at its foot to full height
 *   [data-img]     inside a wipe or strip: the image settles from a slight zoom and drifts
 *   [data-rule]    hairlines draw across (data-rule="y": downward)
 *   [data-count]   numerals count up from zero (words are left as they are)
 */
export function reveals(root: Element) {
  const q = gsap.utils.selector(root);

  q("[data-lines]").forEach((el: Element) => {
    gsap.from(el.querySelectorAll("[data-line]"), {
      yPercent: 112, duration: 1.5, stagger: 0.12, ease: "expo.out", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  q("[data-fade]").forEach((el: Element) => {
    gsap.from(el, {
      y: 22, autoAlpha: 0, duration: 1.4, ease: "expo.out", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 92%" },
    });
  });

  q("[data-wipe], [data-strip]").forEach((el: Element) => {
    const strip = el.hasAttribute("data-strip");
    gsap.fromTo(el, { clipPath: strip ? "inset(88% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }, {
      clipPath: "inset(0% 0% 0% 0%)", duration: strip ? 1.9 : 1.7, ease: "expo.inOut", delay: delay(el),
      scrollTrigger: { trigger: el, start: "top 75%" },
    });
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
}
