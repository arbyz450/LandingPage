"use client";
import { useEffect, useRef } from "react";
import type { DrawingName } from "@/lib/media";
import styles from "./Media.module.css";

const PLATE = "radial-gradient(120% 120% at 85% 0%, #173a74 0%, #0c2147 42%, #071630 78%)";

type Props = {
  drawing?: DrawingName;
  /** background-position of the drawing, e.g. "30% 60%". */
  focal?: string;
  /** Scale of the sheet inside the frame (1 = cover). */
  zoom?: number;
  /** The slow drift and the light sweep; off gives a still sheet. */
  ambient?: boolean;
  className?: string;
};

/**
 * The placeholder that stands in until a film or photograph exists: one of the
 * firm's architectural drawings over the navy plate glow, alive with a slow
 * drift (26s) and a soft band of light crossing it (11s). Both are transform-
 * only, switched off for reduced motion, and paused while off screen
 * (data-inview). Decorative: hidden from assistive technology.
 * Fills its positioned parent (absolute, inset 0).
 */
export default function Drawing({ drawing = "elevation", focal = "50% 50%", zoom = 1, ambient = true, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ambient || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      el.dataset.inview = e.isIntersecting ? "true" : "false";
    }, { rootMargin: "10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ambient]);

  return (
    <div ref={ref} aria-hidden="true" className={`${styles.drawing} absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -inset-[4%]" style={zoom !== 1 ? { transform: `scale(${zoom})` } : undefined}>
        <div
          className={`absolute inset-0 bg-cover bg-no-repeat ${ambient ? styles.ambient : ""}`}
          style={{
            backgroundImage: `url(/blueprints/${drawing}.svg), ${PLATE}`,
            backgroundSize: "cover, cover",
            backgroundPosition: `${focal}, center`,
          }}
        />
      </div>
      {ambient && <div className={`${styles.sweep} absolute inset-0`} />}
    </div>
  );
}
