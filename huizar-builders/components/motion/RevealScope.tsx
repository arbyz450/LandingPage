"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";

/**
 * Brings the shared scroll choreography (see lib/reveal.ts) to server-rendered
 * sections: mark children with data-lines, data-fade, data-wipe, data-strip,
 * data-rule and they animate as they come into view.
 */
export default function RevealScope({ children, className = "", as: Tag = "div", ...rest }: { children: React.ReactNode; className?: string; as?: "div" | "section" } & React.HTMLAttributes<HTMLElement>) {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => reveals(root.current!));
  }, root);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={root as any} className={className} {...rest}>
      {children}
    </Tag>
  );
}
