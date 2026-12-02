"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "#residences", label: "Residences" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#studio", label: "Studio" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid || open ? "bg-ink/95 backdrop-blur-sm py-4" : "bg-transparent py-7"
      }`}
    >
      <div className="mx-auto flex max-w-site items-center justify-between px-6 md:px-12">
        <a href="#top" className="text-bone leading-none" aria-label={`${site.name}, back to top`}>
          <span className="block font-serif text-2xl tracking-[0.35em]">HUIZAR</span>
          <span className="eyebrow mt-1 block text-[0.55rem] text-bronze-light tracking-[0.5em]">Builders</span>
        </a>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="eyebrow text-bone/80 hover:text-bone transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#inquire" className="eyebrow border border-bronze/70 px-5 py-2.5 text-bone hover:bg-bronze hover:text-ink transition-colors">
            Inquire
          </a>
        </nav>

        <button
          className="md:hidden text-bone eyebrow"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="md:hidden px-6 pt-8 pb-10 flex flex-col gap-6" aria-label="Mobile">
          {[...links, { href: "#inquire", label: "Inquire" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-serif text-3xl text-bone">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
