"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.4 });
}

export { gsap, ScrollTrigger, useGSAP };

/** Matches desktop-class devices where heavier scroll choreography is appropriate. */
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
