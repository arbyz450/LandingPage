"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { site } from "@/content/site";

/**
 * Sits beneath the page and is revealed as the content above scrolls away;
 * the oversized wordmark rises into place as it appears.
 */
export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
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
  }, { scope: root });

  const year = new Date().getFullYear();
  const tel = site.phone.replace(/[^\d+]/g, "");

  return (
    <footer ref={root} className="sticky bottom-0 z-0 overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-60 blueprint-grid" />
      <div data-foot-inner className="container-site relative flex min-h-[100svh] flex-col justify-between pb-8 pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-5xl md:text-6xl">
              Build something <em className="italic text-azure-light">lasting.</em>
            </p>
            <a href="#inquire" className="btn-light mt-10">Arrange a Private Consultation</a>
          </div>
          <nav className="md:col-span-3 md:col-start-7" aria-label="Footer">
            <p className="eyebrow text-white/40">Explore</p>
            <ul className="mt-6 space-y-3 text-lg">
              {[["#residences", "Residences"], ["#studio", "Studio"], ["#services", "Services"], ["#process", "Process"], ["#inquire", "Inquire"]].map(([h, l]) => (
                <li key={h}><a href={h} className="text-white/75 transition-colors hover:text-azure-light">{l}</a></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="eyebrow text-white/40">Contact</p>
            <ul className="mt-6 space-y-3 text-lg text-white/75">
              <li>{site.serviceArea}</li>
              {site.address && <li>{site.address}</li>}
              {site.phone && <li><a href={`tel:${tel}`} className="hover:text-azure-light">{site.phone}</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-azure-light">{site.email}</a></li>}
              {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener" className="hover:text-azure-light">Instagram</a></li>}
              {site.houzz && <li><a href={site.houzz} target="_blank" rel="noopener" className="hover:text-azure-light">Houzz</a></li>}
            </ul>
          </div>
        </div>

        <div>
          <div aria-hidden="true" className="mt-16 flex justify-between overflow-hidden font-serif text-[23vw] leading-[0.78] tracking-[-0.02em] text-white">
            {"HUIZAR".split("").map((l, i) => (
              <span key={i} data-foot-letter className="inline-block">{l}</span>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:justify-between">
            <p>© {year} {site.name}. All rights reserved.</p>
            {site.licenseNumber && <p>California License #{site.licenseNumber}</p>}
            <p>Custom Homes · Estates · Renovation</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
