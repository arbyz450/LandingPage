"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";

/**
 * Generic scroll choreography for server-rendered sections: [data-fade]
 * elements rise in, [data-clip] figures wipe open and their [data-img]
 * contents drift for parallax, [data-rule] lines draw across.
 */
export default function RevealScope({ children, className = "", as: Tag = "div", ...rest }: { children: React.ReactNode; className?: string; as?: "div" | "section" } & React.HTMLAttributes<HTMLElement>) {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 26, autoAlpha: 0, duration: 1.2, scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0% 0% 0% 100%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 78%" },
        });
        const img = el.querySelector("[data-img]");
        if (img) gsap.fromTo(img, { yPercent: -7, scale: 1.14 }, {
          yPercent: 7, scale: 1.02, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
    });
  }, root);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={root as any} className={className} {...rest}>
      {children}
    </Tag>
  );
}
