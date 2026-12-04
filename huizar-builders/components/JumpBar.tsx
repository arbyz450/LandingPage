"use client";
import { useEffect, useRef, useState } from "react";
import { sections, scrollToId } from "./Navbar";

/**
 * A sticky "jump ahead" index under the header. It slides up when the header
 * hides, and marks the section currently on screen.
 */
export default function JumpBar() {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);

  // A section is "current" while it crosses a line 45% down the screen.
  useEffect(() => {
    const els = sections.map((s) => document.querySelector(s.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
          else if (e.target === els[0] && e.boundingClientRect.top > 0) setActive(null);
        });
      },
      { rootMargin: "-45% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keep the active item visible on narrow screens without moving the page.
  useEffect(() => {
    const ul = list.current;
    const el = ul?.querySelector<HTMLElement>(`[data-href="${active}"]`);
    if (!ul || !el) return;
    ul.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Jump to section"
      className="sticky z-50 border-b border-rule bg-white/95 backdrop-blur-md transition-[top] duration-500 ease-expo"
      style={{ top: "var(--hdr)" }}
    >
      <div className="container-site flex items-stretch gap-8">
        <p className="kicker hidden shrink-0 items-center py-5 text-navy-900 xl:flex">Jump ahead</p>
        <ul ref={list} className="no-scrollbar -mx-6 flex flex-1 gap-8 overflow-x-auto px-6 md:mx-0 md:px-0 lg:justify-between lg:gap-4">
          {sections.map((s) => {
            const on = active === s.href;
            return (
              <li key={s.href} data-href={s.href} className="relative shrink-0">
                <a
                  href={s.href}
                  onClick={(e) => { e.preventDefault(); scrollToId(s.href); }}
                  aria-current={on ? "location" : undefined}
                  className="group block py-4"
                >
                  <span className="kicker-sm block text-[0.6rem] text-ink/75">{s.over}</span>
                  <span className={`mt-0.5 flex items-center gap-2 font-serif text-[1.05rem] transition-colors ${on ? "text-cobalt" : "text-navy-900 group-hover:text-cobalt"}`}>
                    {s.label}
                    <span aria-hidden="true" className={`text-cobalt transition-transform duration-500 ease-expo ${on ? "rotate-90" : "group-hover:translate-x-1"}`}>→</span>
                  </span>
                </a>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-cobalt transition-transform duration-700 ease-expo ${on ? "scale-x-100" : "scale-x-0"}`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
