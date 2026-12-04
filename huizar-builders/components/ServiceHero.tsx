"use client";
import { Fragment, useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Lines, { titleLines } from "./motion/Lines";
import { site } from "@/content/site";

type Crumb = { name: string; href?: string };

/**
 * The opening plate of an inner page: breadcrumb, a label, then the keyword
 * heading in capitals. Like the home page, it holds still while the next
 * section slides up over it.
 */
export default function ServiceHero({ kicker, title, crumbs, note = site.serviceArea }: { kicker: string; title: string; crumbs: Crumb[]; note?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      const cover = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-sh-media]", { scale: 1.08, ease: "none", scrollTrigger: cover });
      gsap.to("[data-sh-title]", { yPercent: -40, ease: "none", scrollTrigger: cover });
      gsap.to("[data-sh-dim]", { opacity: 0.65, ease: "none", scrollTrigger: cover });
    });
  }, { scope: root });

  return (
    <div ref={root} data-header="dark" className="hero-intro sticky top-0 z-0 h-[88svh] min-h-[560px] bg-white py-2 md:py-3">
      <section aria-labelledby="page-title" className="plate flex h-full flex-col">
        <div data-hero-wipe className="absolute inset-0">
          <div data-sh-media className="absolute inset-0 will-change-transform">
            <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_0%,#1b4588_0%,#0c2147_42%,#071630_78%)]" />
            <div
              className="absolute inset-y-0 right-0 w-full opacity-50 md:w-[70%] [&>svg]:h-full [&>svg]:w-full"
              aria-hidden="true"
              data-hero-drawing
              dangerouslySetInnerHTML={{ __html: elevationSvg }}
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,22,48,0.94)_0%,rgba(7,22,48,0.6)_50%,rgba(7,22,48,0.1)_85%)]" />
        <div data-sh-dim className="pointer-events-none absolute inset-0 bg-navy-950 opacity-0" />

        <div className="container-site relative z-10 flex flex-1 flex-col justify-between pb-10 pt-28 md:pb-14">
          <nav aria-label="Breadcrumb" data-hero-fade style={{ ["--i" as string]: 0 }}>
            <ol className="tiny flex flex-wrap items-center gap-2 text-white/65">
              <li><Link href="/" className="inline-flex min-h-[44px] items-center hover:text-white">Home</Link></li>
              {crumbs.map((c) => (
                <Fragment key={c.name}>
                  <li aria-hidden="true">/</li>
                  <li {...(c.href ? {} : { "aria-current": "page" as const })} className={c.href ? "" : "text-white"}>
                    {c.href ? <Link href={c.href} className="inline-flex min-h-[44px] items-center hover:text-white">{c.name}</Link> : c.name}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>
          <div data-sh-title className="will-change-transform">
            <p data-hero-fade style={{ ["--i" as string]: 1 }} className="label mb-6 text-azure-light">({kicker})</p>
            <h1 id="page-title" className="title max-w-6xl text-[clamp(2.4rem,5.4vw,5.6rem)] leading-[0.95] tracking-[-0.015em]">
              <Lines lines={titleLines(title)} />
            </h1>
            <p data-hero-fade style={{ ["--i" as string]: 3 }} className="tiny mt-8 text-white/65">{note}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
