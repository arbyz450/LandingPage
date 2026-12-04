"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { site, services } from "@/content/site";

export const sections = [
  { href: "#about", label: "The Firm" },
  { href: "#expertise", label: "What We Build" },
  { href: "#work", label: "Who We Serve" },
  { href: "#process", label: "How We Work" },
  { href: "#faq", label: "Questions" },
  { href: "#inquire", label: "Inquiries" },
];

/** The few links shown in the bar itself on larger screens. */
const quick = [
  { href: "/services", label: "Services", page: true },
  { href: "#process", label: "Approach" },
  { href: "#faq", label: "Questions" },
];

type LenisLike = { stop: () => void; start: () => void; scrollTo: (t: string | number, o?: object) => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

/** Scrolls smoothly to an in-page anchor. */
export function scrollToId(href: string) {
  const l = lenis();
  const el = document.querySelector<HTMLElement>(href);
  if (!el) return;
  const top = href === "#top" ? 0 : el.getBoundingClientRect().top + window.scrollY;
  if (l) l.scrollTo(top, { duration: 1.8 });
  else window.scrollTo({ top, behavior: "smooth" });
}

function Wordmark() {
  return (
    <span className="relative block leading-none">
      {/* A single roof pitch drawn over the name. */}
      <svg aria-hidden="true" viewBox="0 0 120 14" className="mb-1 h-[8px] w-[84px] opacity-70">
        <path d="M2 13 L60 2 L118 13" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <span className="block font-serif text-[1.45rem] tracking-[0.22em] md:text-[1.55rem]">HUIZAR</span>{" "}
      <span className="tiny mt-1 block text-[0.5rem] tracking-[0.62em] opacity-75">Builders</span>
    </span>
  );
}

export default function Navbar() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);
  // "dark" while the bar sits over a navy plate, "light" over the white page.
  const [tone, setTone] = useState<"dark" | "light">("dark");

  useGSAP(() => {
    gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    // Read what is under the bar: the topmost section at its baseline.
    let frame = 0;
    const sample = () => {
      frame = 0;
      const y = 40;
      const hit = document.elementsFromPoint(window.innerWidth / 2, y)
        .find((el) => !header.current?.contains(el) && !menu.current?.contains(el));
      const zone = hit?.closest<HTMLElement>("[data-header]")?.dataset.header;
      setTone(zone === "dark" ? "dark" : "light");
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(sample); };
    sample();

    // Slide away on scroll down, return on scroll up.
    let hidden = false;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        queue();
        const hide = self.scroll() > 160 && self.direction === 1;
        if (hide === hidden) return;
        hidden = hide;
        gsap.to(header.current, { yPercent: hide ? -100 : 0, duration: 0.7, ease: "expo.out", overwrite: true });
      },
      onRefresh: queue,
    });

    gsap.set(menu.current, { clipPath: "inset(0% 0% 100% 0%)", visibility: "hidden" });
    tl.current = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } })
      .set(menu.current, { visibility: "visible" })
      .to(menu.current, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 })
      .from("[data-menu-link]", { yPercent: 110, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.4)
      .from("[data-menu-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.55);
    return () => cancelAnimationFrame(frame);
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

  const dark = open || tone === "dark";

  return (
    <>
      <header
        ref={header}
        className={`fixed inset-x-0 top-0 z-[67] transition-[background-color,color] duration-500 ${
          dark ? "bg-transparent text-white" : "bg-white/85 text-navy-900 backdrop-blur-md"
        }`}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-8">
          <a href={anchor("#top")} onClick={go("#top")} aria-label={`${site.name}, back to top`}>
            <Wordmark />
          </a>

          <div className="flex items-center gap-2 md:gap-8">
            <nav aria-label="Primary" className={`hidden items-center gap-8 transition-opacity duration-300 lg:flex ${open ? "pointer-events-none opacity-0" : ""}`} aria-hidden={open || undefined}>
              {quick.map((q) => q.page ? (
                <Link key={q.href} href={q.href} tabIndex={open ? -1 : undefined} className="tiny opacity-80 transition-opacity hover:opacity-100">{q.label}</Link>
              ) : (
                <a key={q.href} href={anchor(q.href)} onClick={go(q.href)} tabIndex={open ? -1 : undefined} className="tiny opacity-80 transition-opacity hover:opacity-100">{q.label}</a>
              ))}
            </nav>
            <a
              href={anchor("#inquire")}
              onClick={go("#inquire")}
              tabIndex={open ? -1 : undefined}
              aria-hidden={open || undefined}
              className={`hidden md:inline-flex ${dark ? "pill-light" : "pill-dark"} transition-opacity duration-300 ${open ? "pointer-events-none opacity-0" : ""}`}
            >
              {site.cta}
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group relative flex h-11 items-center gap-3 pl-2"
            >
              <span className="tiny">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span className={`absolute right-0 h-px w-6 bg-current transition-all duration-500 ease-expo ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute right-0 h-px bg-current transition-all duration-500 ease-expo ${open ? "top-1.5 w-6 -rotate-45" : "top-2.5 w-4 group-hover:w-6"}`} />
              </span>
            </button>
          </div>
        </div>
        {/* A hairline that draws across on arrival, then fills as the page is read. */}
        <div className={`container-site transition-opacity duration-300 ${open ? "opacity-0" : ""}`} aria-hidden="true">
          <div className="rule-intro relative h-px bg-current opacity-25" />
          <div className="relative -mt-px h-px">
            <div data-progress className="h-full origin-left scale-x-0 bg-current opacity-70" />
          </div>
        </div>
      </header>

      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="invisible fixed inset-0 z-[66] overflow-y-auto bg-[linear-gradient(160deg,#0c2147_0%,#071630_55%,#040b18_100%)] text-white"
        data-lenis-prevent
      >
        <div className="container-site relative flex min-h-full flex-col justify-between gap-12 pb-10 pt-32 lg:flex-row lg:items-end lg:pb-16">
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
                    <span className="label w-8 text-azure-light">({i + 1})</span>
                    <span className="title text-display-lg text-white/90 transition-all duration-700 ease-expo group-hover/link:translate-x-3 group-hover/link:text-white">
                      {l.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-sm space-y-5 lg:text-right">
            <p data-menu-fade className="label text-azure-light">(Services)</p>
            <ul className="space-y-2">
              {services.map((sv) => (
                <li key={sv.slug} data-menu-fade>
                  <Link
                    href={`/services/${sv.slug}`}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className="font-serif text-lg text-white/80 transition-colors hover:text-white"
                  >
                    {sv.name}
                  </Link>
                </li>
              ))}
              <li data-menu-fade>
                <Link href="/services" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="tiny inline-flex min-h-[44px] items-center text-azure-light transition-colors hover:text-white">
                  All services →
                </Link>
              </li>
            </ul>
            <p data-menu-fade className="tiny pt-4 text-white/60">{site.serviceArea}</p>
            {site.phone && <p data-menu-fade className="font-serif text-3xl">{site.phone}</p>}
            {site.email && <p data-menu-fade className="text-white/75">{site.email}</p>}
            <a data-menu-fade href={anchor("#inquire")} onClick={go("#inquire")} tabIndex={open ? 0 : -1} className="pill-light">
              {site.cta}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
