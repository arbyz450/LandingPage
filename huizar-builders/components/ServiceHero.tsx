"use client";
import { Fragment, useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Split from "./motion/Split";
import { site } from "@/content/site";

type Crumb = { name: string; href?: string };

/** The opening of an inner page: breadcrumb, a kicker, then the keyword heading set large. */
export default function ServiceHero({ kicker, title, crumbs, note = site.serviceArea }: { kicker: string; title: string; crumbs: Crumb[]; note?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.to("[data-sh-media]", {
        yPercent: 16, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-sh-title]", {
        yPercent: -25, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="hero-intro field-blue relative flex min-h-[560px] flex-col overflow-hidden pt-[76px] text-white md:h-[78svh]">
      <div data-sh-media className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0 opacity-50 blueprint-grid" />
        <div
          className="absolute inset-y-0 right-0 w-full opacity-50 md:w-[75%] [&>svg]:h-full [&>svg]:w-full"
          aria-hidden="true"
          data-hero-drawing
          dangerouslySetInnerHTML={{ __html: elevationSvg }}
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,33,71,0.94)_0%,rgba(12,33,71,0.6)_50%,rgba(12,33,71,0.1)_85%)]" />

      <div className="container-site relative z-10 flex flex-1 flex-col justify-between pb-12 pt-10 md:pb-16">
        <nav aria-label="Breadcrumb" data-hero-fade style={{ ["--i" as string]: 0 }}>
          <ol className="kicker-sm flex flex-wrap items-center gap-2 text-white/65">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            {crumbs.map((c) => (
              <Fragment key={c.name}>
                <li aria-hidden="true">/</li>
                <li {...(c.href ? {} : { "aria-current": "page" as const })} className={c.href ? "" : "text-white"}>
                  {c.href ? <Link href={c.href} className="hover:text-white">{c.name}</Link> : c.name}
                </li>
              </Fragment>
            ))}
          </ol>
        </nav>
        <div data-sh-title className="will-change-transform">
          <p data-hero-fade style={{ ["--i" as string]: 1 }} className="kicker mb-4 text-[0.85rem] text-white md:text-base">{kicker}</p>
          <h1 className="grand max-w-6xl text-[clamp(2.4rem,5.6vw,5.5rem)] leading-[0.94]">
            <Split text={title} />
          </h1>
          <p data-hero-fade style={{ ["--i" as string]: 3 }} className="kicker-sm mt-8 text-white/70">{note}</p>
        </div>
      </div>
    </section>
  );
}
