"use client";
import { useEffect, useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import Link from "next/link";
import { site, services, footerLine } from "@/content/site";
import { credits } from "@/content/credits";
import { licenseLookupUrl } from "@/lib/seo";
import Lines from "./motion/Lines";
import { Arrow, scrollToId } from "./Navbar";

/** Links in the footer columns: 44px tall targets, white/80 turning white. */
const footLink = "inline-flex min-h-[44px] items-center py-1 leading-snug text-white/80 transition-colors hover:text-white";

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

  // The inquiry form is on this page (home, the hub, every service page):
  // glide to it; otherwise the link goes to the home page's form.
  const toForm = (e: React.MouseEvent) => {
    if (!document.querySelector("#inquire")) return;
    e.preventDefault();
    scrollToId("#inquire");
  };

  const year = new Date().getFullYear();
  const tel = site.phone.replace(/[^\d+]/g, "");

  return (
    <footer ref={root} data-footer data-header="dark" className="invisible sticky bottom-0 z-0 overflow-hidden bg-navy-900 bg-footer text-white">
      <div data-foot-inner className="container-site relative flex min-h-[100svh] flex-col justify-between pb-8 pt-32">
        <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-6 lg:gap-x-10">
          <div className="md:col-span-12 lg:col-span-6">
            <p className="title text-display-xl"><Lines lines={footerLine} /></p>
            <a href="/#inquire" onClick={toForm} className="btn btn-ice mt-10">{site.cta}</a>
          </div>

          <nav className="md:col-span-6 lg:col-span-3 lg:col-start-8" aria-label="Services">
            <p className="label text-azure-light">(Services)</p>
            <ul className="mt-5 text-base">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className={footLink}>{s.name}</Link></li>
              ))}
              <li className="mt-2">
                <Link href="/services" className="link-caps">All services <Arrow /></Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-6 lg:col-span-2 lg:col-start-11">
            <p className="label text-azure-light">(Contact)</p>
            <ul className="mt-5 text-base text-white/80">
              <li className="py-2.5 leading-snug">{site.serviceArea}</li>
              {site.address && <li className="py-2.5 leading-snug">{site.address}</li>}
              {site.phone && <li><a href={`tel:${tel}`} className={footLink}>{site.phone}</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`} className={`${footLink} break-all`}>{site.email}</a></li>}
              {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener" className={footLink}>LinkedIn</a></li>}
              {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener" className={footLink}>Instagram</a></li>}
              <li><a href="/#inquire" onClick={toForm} className={footLink}>Project inquiries</a></li>
            </ul>
          </div>
        </div>

        <div>
          <div aria-hidden="true" className="mt-16 flex justify-between overflow-hidden font-display text-[21vw] leading-[0.8] tracking-[-0.01em] text-white">
            {"HUIZAR".split("").map((l, i) => (
              <span key={i} data-foot-letter className="inline-block">{l}</span>
            ))}
          </div>
          <div className="small mt-8 flex flex-col gap-y-1 border-t border-white/15 pt-6 text-white/70 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-10">
            {/* The year is fixed at build time; the client may be in a later one. */}
            <p>© <span suppressHydrationWarning>{year}</span> {site.name}. All rights reserved.</p>
            {site.licenseNumber && (
              <p>
                CSLB Lic. No.{" "}
                <a href={licenseLookupUrl(site.licenseNumber)} target="_blank" rel="noopener" className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white">
                  {site.licenseNumber}
                </a>
                {site.licenseClass && ` · ${site.licenseClass}`}
              </p>
            )}
            <p>{site.tagline}</p>
            {/* Placeholder photographs and films are licensed stock: credited on their own page. */}
            {credits.length > 0 && (
              <p>
                <Link href="/credits" className="inline-flex min-h-[44px] items-center underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white">
                  Image credits
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
