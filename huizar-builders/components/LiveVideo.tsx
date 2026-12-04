"use client";
import { useEffect, useRef, useState } from "react";

/**
 * A film shown like a moving photograph: muted, looping, inline, with no play
 * button to press. It plays only while on screen (so off-screen films cost
 * nothing), stays on its poster for visitors who ask for reduced motion, and
 * offers a small pause control, since moving images that run on their own
 * must be possible to stop (WCAG 2.2.2).
 */
export default function LiveVideo({ src, poster, label, className = "" }: { src: string; poster?: string; label: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) { setStill(true); setPaused(true); return; }
    // Load and play only when the film comes near the screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (el.preload !== "auto") el.preload = "auto";
        if (!el.dataset.userPaused) el.play().catch(() => setPaused(true));
      } else {
        el.pause();
      }
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) { delete el.dataset.userPaused; el.play().catch(() => undefined); setPaused(false); }
    else { el.dataset.userPaused = "1"; el.pause(); setPaused(true); }
  };

  return (
    <div className={`relative overflow-hidden bg-navy-900 ${className}`}>
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={false}
        preload="none"
        aria-label={label}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      {!still && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play film" : "Pause film"}
          className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-colors hover:text-white"
        >
          <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-navy-900/30 backdrop-blur-sm">
            {paused ? (
              <svg viewBox="0 0 10 10" className="ml-[1px] h-2.5 w-2.5" fill="currentColor"><path d="M2 1 L9 5 L2 9 Z" /></svg>
            ) : (
              <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" fill="currentColor"><rect x="2" y="1" width="2" height="8" /><rect x="6" y="1" width="2" height="8" /></svg>
            )}
          </span>
        </button>
      )}
    </div>
  );
}
