"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

const links = [
  { href: "#residences", label: "Residences" },
  { href: "#studio", label: "Studio" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#inquire", label: "Inquire" },
];

type LenisLike = { stop: () => void; start: () => void; scrollTo: (t: string, o?: object) => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

export default function Navbar() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    // Progress line across the top of the page.
    gsap.to("[data-progress]", {
      scaleX: 1, ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });

    // Hide on scroll down, reveal on scroll up; solid backdrop once off the hero.
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        header.current?.classList.toggle("nav-solid", y > 80);
        if (y < 120) gsap.to(header.current, { yPercent: 0, duration: 0.6, overwrite: true });
        else gsap.to(header.current, { yPercent: self.direction === 1 ? -110 : 0, duration: 0.6, overwrite: true });
      },
    });

    // Full-screen menu timeline.
    gsap.set(menu.current, { clipPath: "inset(0% 0% 100% 0%)", visibility: "hidden" });
    tl.current = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } })
      .set(menu.current, { visibility: "visible" })
      .to(menu.current, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 })
      .from("[data-menu-link]", { yPercent: 120, duration: 1.1, stagger: 0.06, ease: "expo.out" }, 0.45)
      .from("[data-menu-fade]", { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.6);
  });

  useEffect(() => {
    if (!tl.current) return;
    if (open) { lenis()?.stop(); tl.current.timeScale(1).play(); }
    else { lenis()?.start(); tl.current.timeScale(1.6).reverse(); }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const l = lenis();
    setTimeout(() => {
      if (l) l.scrollTo(href, { duration: 2 });
      else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, open ? 500 : 0);
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-[2px]">
        <div data-progress className="h-full origin-left scale-x-0 bg-azure" />
      </div>

      <header ref={header} className="group fixed inset-x-0 top-0 z-[65] transition-colors duration-500 [&.nav-solid]:bg-navy-950/90 [&.nav-solid]:backdrop-blur-xl">
        <div className="container-site flex items-center justify-between py-5 md:py-6">
          <a href="#top" onClick={go("#top")} className="leading-none text-white" aria-label={`${site.name}, back to top`}>
            <span className="block font-serif text-[1.7rem] tracking-[0.28em]">HUIZAR</span>{" "}
            <span className="eyebrow mt-1 block text-[0.52rem] tracking-[0.62em] text-azure-light">Builders</span>
          </a>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Main">
            {links.slice(0, 4).map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={go(l.href)}
                className="group/nav relative py-2 text-[0.8rem] tracking-[0.04em] text-white/75 transition-colors duration-300 hover:text-white"
              >
                {l.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-azure-light transition-transform duration-500 ease-expo group-hover/nav:scale-x-100" />
              </a>
            ))}
            <a href="#inquire" onClick={go("#inquire")} className="btn-light !px-6 !py-3">Private Consultation</a>
          </nav>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="flex h-11 items-center gap-3 rounded-full bg-white px-5 text-navy-900 lg:hidden"
          >
            <span className="eyebrow text-[0.62rem]">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-px w-5 bg-navy-900 transition-all duration-500 ease-expo ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 h-px w-5 bg-navy-900 transition-all duration-500 ease-expo ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="invisible fixed inset-0 z-[60] overflow-hidden bg-navy-900 text-white"
        data-lenis-prevent
      >
        <div className="absolute inset-0 opacity-40 blueprint-grid" />
        <div className="container-site relative flex h-full flex-col justify-end pb-10 pt-32 md:flex-row md:items-end md:justify-between md:pb-16">
          <nav aria-label="Mobile">
            <ul>
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <a
                    href={l.href}
                    onClick={go(l.href)}
                    tabIndex={open ? 0 : -1}
                    data-menu-link
                    className="group/link flex items-baseline gap-5 py-1 font-serif text-display-xl text-white/90 transition-colors hover:text-azure-light"
                  >
                    <span className="eyebrow text-[0.65rem] text-azure-light">{String(i + 1).padStart(2, "0")}</span>
                    <span className="transition-transform duration-700 ease-expo group-hover/link:translate-x-4">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 space-y-6 md:mt-0 md:max-w-xs md:text-right">
            <p data-menu-fade className="eyebrow text-azure-light">{site.serviceArea}</p>
            {site.phone && <p data-menu-fade className="font-serif text-3xl">{site.phone}</p>}
            {site.email && <p data-menu-fade className="text-white/70">{site.email}</p>}
            <p data-menu-fade className="text-sm leading-relaxed text-white/50">
              Custom estates, hillside homes and whole-home renovations, built by appointment.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
