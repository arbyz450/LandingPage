"use client";
import { useEffect, useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import Link from "next/link";
import { site, services, footerLine } from "@/content/site";
import { licenseLookupUrl } from "@/lib/seo";
import Lines from "./motion/Lines";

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
    <footer ref={root} data-footer data-header="dark" className="invisible sticky bottom-0 z-0 overflow-hidden bg-[linear-gradient(180deg,#0c2147_0%,#071630_45%,#040b18_100%)] text-white">
      <div data-foot-inner className="container-site relative flex min-h-[100svh] flex-col justify-between pb-8 pt-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="title text-display-xl"><Lines lines={footerLine} /></p>
            <a href="/#inquire" className="pill-light mt-10">{site.cta}</a>
          </div>
          <nav className="md:col-span-3 md:col-start-8" aria-label="Services">
            <p className="label text-azure-light">(Services)</p>
            <ul className="mt-6 space-y-3 text-[0.98rem]">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-white/80 transition-colors hover:text-white">{s.name}</Link></li>
              ))}
              <li><Link href="/services" className="tiny inline-flex min-h-[44px] items-center text-white/65 transition-colors hover:text-white">All services →</Link></li>
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="label text-azure-light">(Contact)</p>
            <ul className="mt-6 space-y-3 text-[0.98rem] text-white/80">
              <li>{site.serviceArea}</li>
              {site.address && <li>{site.address}</li>}
              {site.phone && <li><a href={`tel:${tel}`} className="hover:text-white">{site.phone}</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>}
              {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener" className="hover:text-white">LinkedIn</a></li>}
              {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener" className="hover:text-white">Instagram</a></li>}
              <li><a href="/#inquire" className="hover:text-white">Project inquiries</a></li>
            </ul>
          </div>
        </div>

        <div>
          <div aria-hidden="true" className="mt-16 flex justify-between overflow-hidden font-serif text-[21vw] leading-[0.8] tracking-[-0.01em] text-white">
            {"HUIZAR".split("").map((l, i) => (
              <span key={i} data-foot-letter className="inline-block">{l}</span>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 md:flex-row md:justify-between">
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
