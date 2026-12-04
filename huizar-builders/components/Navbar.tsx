"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { site, services } from "@/content/site";

export const sections = [
  { href: "#studio", over: "The", label: "Firm" },
  { href: "#expertise", over: "What we", label: "Build" },
  { href: "#work", over: "Who we", label: "Serve" },
  { href: "#process", over: "How we", label: "Work" },
  { href: "#faq", over: "Common", label: "Questions" },
  { href: "#inquire", over: "Start a", label: "Conversation" },
];

type LenisLike = { stop: () => void; start: () => void; scrollTo: (t: string | number, o?: object) => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

/** Scrolls smoothly to an in-page anchor, leaving room for the sticky jump bar. */
export function scrollToId(href: string) {
  const l = lenis();
  const el = document.querySelector<HTMLElement>(href);
  if (!el) return;
  const offset = href === "#top" ? 0 : -64;
  if (l) l.scrollTo(href === "#top" ? 0 : el.getBoundingClientRect().top + window.scrollY + offset, { duration: 1.8 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
}

function Wordmark({ light = false }: { light?: boolean }) {
  const accent = `transition-colors duration-500 ${light ? "text-azure-light" : "text-cobalt"}`;
  return (
    <span className={`relative block text-center leading-none transition-colors duration-500 ${light ? "text-white" : "text-navy-900"}`}>
      {/* A single roof pitch drawn over the name. */}
      <svg aria-hidden="true" viewBox="0 0 120 14" className={`mx-auto mb-1 h-[9px] w-[92px] ${accent}`}>
        <path d="M2 13 L60 2 L118 13" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span className="block font-serif text-[1.55rem] tracking-[0.2em] md:text-[1.7rem]">HUIZAR</span>{" "}
      <span className={`kicker-sm mt-1 block text-[0.5rem] tracking-[0.55em] ${accent}`}>Builders</span>
    </span>
  );
}

export default function Navbar() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    // Slide away on scroll down, return on scroll up. The jump bar reads --hdr.
    let hidden = false;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        const hide = self.scroll() > 160 && self.direction === 1;
        if (hide === hidden) return;
        hidden = hide;
        document.documentElement.classList.toggle("hdr-hidden", hide);
        gsap.to(header.current, { yPercent: hide ? -100 : 0, duration: 0.6, ease: "expo.out", overwrite: true });
      },
    });

    gsap.set(menu.current, { clipPath: "inset(0% 0% 100% 0%)", visibility: "hidden" });
    tl.current = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } })
      .set(menu.current, { visibility: "visible" })
      .to(menu.current, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 })
      .from("[data-menu-link]", { yPercent: 110, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.4)
      .from("[data-menu-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.55);
  });

  useEffect(() => {
    if (!tl.current) return;
    if (open) { lenis()?.stop(); tl.current.timeScale(1).play(); }
    else { lenis()?.start(); tl.current.timeScale(1.7).reverse(); }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const anchor = (href: string) => (isHome ? href : `/${href === "#top" ? "" : href}`);

  // On the home page, glide to the section; elsewhere, let the link navigate.
  const go = (href: string) => (e: React.MouseEvent) => {
    const wasOpen = open;
    setOpen(false);
    if (!isHome) return;
    e.preventDefault();
    setTimeout(() => scrollToId(href), wasOpen ? 550 : 0);
  };

  return (
    <>
      {/* While the menu is open the header sits above it, clear, so Close stays in reach. */}
      <header
        ref={header}
        className={`fixed inset-x-0 top-0 border-b transition-[background-color,border-color] ${
          open
            ? "z-[67] border-transparent bg-transparent duration-300"
            : "z-[65] border-rule bg-white/95 backdrop-blur-md duration-300 [transition-delay:350ms]"
        }`}
      >
        <div className="container-site grid h-[76px] grid-cols-[1fr_auto_1fr] items-center">
          <div className={`flex items-center gap-8 transition-opacity duration-300 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`} aria-hidden={open || undefined}>
            <a href={anchor("#inquire")} onClick={go("#inquire")} tabIndex={open ? -1 : undefined} className="group hidden items-center gap-3 text-[0.95rem] text-navy-900 md:flex">
              <span className="font-serif">{site.cta}</span>
              <span aria-hidden="true" className="text-cobalt transition-transform duration-500 ease-expo group-hover:translate-x-1">→</span>
            </a>
            <span className="kicker-sm hidden text-ink/75 xl:block">{site.serviceArea}</span>
          </div>

          <a href={anchor("#top")} onClick={go("#top")} aria-label={`${site.name}, back to top`}>
            <Wordmark light={open} />
          </a>

          <div className="flex justify-end">
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group relative z-[70] flex h-11 items-center gap-4 text-navy-900"
            >
              <span className={`font-serif text-[1.05rem] transition-colors ${open ? "text-white" : ""}`}>{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3.5 w-6" aria-hidden="true">
                <span className={`absolute right-0 h-[1.5px] transition-all duration-500 ease-expo ${open ? "top-1.5 w-6 rotate-45 bg-white" : "top-0 w-6 bg-navy-900"}`} />
                <span className={`absolute right-0 h-[1.5px] transition-all duration-500 ease-expo ${open ? "top-1.5 w-6 -rotate-45 bg-white" : "top-3 w-4 bg-navy-900 group-hover:w-6"}`} />
              </span>
            </button>
          </div>
        </div>
        <div className={`absolute inset-x-0 bottom-[-1px] h-[2px] transition-opacity ${open ? "opacity-0" : ""}`}>
          <div data-progress className="h-full origin-left scale-x-0 bg-cobalt" />
        </div>
      </header>

      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="field-blue invisible fixed inset-0 z-[66] overflow-y-auto text-white"
        data-lenis-prevent
      >
        <div className="container-site relative flex min-h-full flex-col justify-between gap-12 pb-10 pt-28 lg:flex-row lg:items-end lg:pb-16">
          <nav aria-label="Menu">
            <ul className="grid gap-1">
              {sections.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <a
                    href={anchor(l.href)}
                    onClick={go(l.href)}
                    tabIndex={open ? 0 : -1}
                    data-menu-link
                    className="group/link flex items-baseline gap-6 py-1"
                  >
                    <span className="kicker-sm w-8 text-azure-light">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-display-lg text-white/90 transition-all duration-700 ease-expo group-hover/link:translate-x-3 group-hover/link:text-white">
                      {l.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-sm space-y-5 lg:text-right">
            <p data-menu-fade className="kicker text-azure-light">What we build</p>
            <ul className="space-y-2">
              {services.map((sv) => (
                <li key={sv.slug} data-menu-fade>
                  <Link
                    href={`/services/${sv.slug}`}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className="font-serif text-xl text-white/85 transition-colors hover:text-white"
                  >
                    {sv.name}
                  </Link>
                </li>
              ))}
              <li data-menu-fade>
                <Link href="/services" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="kicker-sm text-azure-light transition-colors hover:text-white">
                  All services →
                </Link>
              </li>
            </ul>
            <p data-menu-fade className="kicker-sm pt-6 text-white/60">{site.serviceArea}</p>
            {site.phone && <p data-menu-fade className="font-serif text-3xl">{site.phone}</p>}
            {site.email && <p data-menu-fade className="text-white/75">{site.email}</p>}
            <a data-menu-fade href={anchor("#inquire")} onClick={go("#inquire")} tabIndex={open ? 0 : -1} className="btn-light">
              {site.cta} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
