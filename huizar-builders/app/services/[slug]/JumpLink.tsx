"use client";
import { Arrow, scrollToId } from "@/components/Navbar";

/**
 * An underlined caps link to a section further down the same page. It glides
 * there (Lenis when it runs) and moves keyboard focus to the section, so the
 * next Tab continues from it. Without scripts it is a plain anchor.
 */
export default function JumpLink({ href, children, className = "" }: { href: `#${string}`; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (!document.querySelector(href)) return;
        e.preventDefault();
        scrollToId(href);
      }}
      className={`link-caps ${className}`}
    >
      {children} <Arrow />
    </a>
  );
}
