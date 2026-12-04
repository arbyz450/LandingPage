"use client";
import { useEffect, useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import Link from "next/link";
import { site, services, footerLine } from "@/content/site";
import { licenseLookupUrl } from "@/lib/seo";

/**
 * Sits beneath the page and is revealed as the content above scrolls away;
 * the oversized wordmark rises into place as it appears.
 */
export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      // The page wrapper lives outside this component's scope, so pass the element itself.
      const curtain = document.querySelector<HTMLElement>("[data-curtain]");
      if (!curtain) return;
      gsap.fromTo("[data-foot-letter]", { yPercent: 100 }, {
        yPercent: 0, ease: "none", stagger: 0.05,
        scrollTrigger: { trigger: curtain, start: "bottom bottom", end: "bottom 25%", scrub: 0.6 },
      });
      gsap.fromTo("[data-foot-inner]", { yPercent: -25 }, {
        yPercent: 0, ease: "none",
        scrollTrigger: { trigger: curtain, start: "bottom bottom", end: "bottom top", scrub: true },
      });
    });
  }, root);

  // The footer waits, invisible, behind the page until the reader nears the end,
  // so it is never painted (or measured as the largest element) on first load.
  useEffect(() => {
    const footer = root.current;
    const end = document.querySelector("[data-curtain-end]");
    if (!footer || !end) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { footer.style.visibility = "visible"; io.disconnect(); }
    }, { rootMargin: "0px 0px 100% 0px" });
    io.observe(end);
    return () => io.disconnect();
  }, []);

  const year = new Date().getFullYear();
  const tel = site.phone.replace(/[^\d+]/g, "");

  return (
    <footer ref={root} data-footer className="invisible sticky bottom-0 z-0 overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-60 blueprint-grid" />
      <div data-foot-inner className="container-site relative flex min-h-[100svh] flex-col justify-between pb-8 pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-display-lg">{footerLine}</p>
            <a href="/#inquire" className="btn-light mt-10">{site.cta} <span aria-hidden="true">→</span></a>
          </div>
          <nav className="md:col-span-3 md:col-start-7" aria-label="Services">
            <p className="kicker-sm text-white/50">What we build</p>
            <ul className="mt-6 space-y-3 text-[1.05rem]">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-white/80 transition-colors hover:text-azure-light">{s.name}</Link></li>
              ))}
              <li><Link href="/services" className="kicker-sm text-white/60 transition-colors hover:text-azure-light">All services →</Link></li>
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="kicker-sm text-white/50">Contact</p>
            <ul className="mt-6 space-y-3 text-[1.05rem] text-white/80">
              <li>{site.serviceArea}</li>
              {site.address && <li>{site.address}</li>}
              {site.phone && <li><a href={`tel:${tel}`} className="hover:text-azure-light">{site.phone}</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-azure-light">{site.email}</a></li>}
              {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener" className="hover:text-azure-light">LinkedIn</a></li>}
              {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener" className="hover:text-azure-light">Instagram</a></li>}
              <li><a href="/#inquire" className="hover:text-azure-light">Project inquiries</a></li>
            </ul>
          </div>
        </div>

        <div>
          <div aria-hidden="true" className="mt-16 flex justify-between overflow-hidden font-serif text-[22vw] leading-[0.8] tracking-[-0.01em] text-white">
            {"HUIZAR".split("").map((l, i) => (
              <span key={i} data-foot-letter className="inline-block">{l}</span>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/55 md:flex-row md:justify-between">
            <p>© {year} {site.name}. All rights reserved.</p>
            {site.licenseNumber && (
              <p>
                CSLB Lic. No.{" "}
                <a href={licenseLookupUrl(site.licenseNumber)} target="_blank" rel="noopener" className="underline decoration-white/30 underline-offset-2 hover:text-white">
                  {site.licenseNumber}
                </a>
                {site.licenseClass && ` · ${site.licenseClass}`}
              </p>
            )}
            <p>{site.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
