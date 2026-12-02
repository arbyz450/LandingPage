"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A soft follower ring for mouse users. Over elements with data-cursor="Label"
 * it grows into a disc carrying that label (e.g. "View", "Drag").
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = ring.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });

    const move = (e: PointerEvent) => {
      gsap.to(el, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const text = target?.dataset.cursor ?? "";
      if (label.current && label.current.textContent !== text) label.current.textContent = text;
      gsap.to(el, {
        width: text ? 96 : 14,
        height: text ? 96 : 14,
        backgroundColor: text ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0)",
        borderColor: text ? "rgba(255,255,255,0)" : "rgba(156,188,255,0.9)",
        duration: 0.5,
        ease: "expo.out",
        overwrite: "auto",
      });
    };
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.3 });
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  });

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="invisible pointer-events-none fixed left-0 top-0 z-[100] hidden h-3.5 w-3.5 items-center justify-center rounded-full border border-azure-light [@media(pointer:fine)]:flex"
    >
      <span ref={label} className="eyebrow text-[0.6rem] text-navy-900" />
    </div>
  );
}
