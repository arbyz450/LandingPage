"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { elevationSvg } from "./blueprintMarkup";
import Split from "./motion/Split";
import type { Service } from "@/content/site";

/** The opening of a service page: breadcrumb, "What we build", the service name set large. */
export default function ServiceHero({ service }: { service: Service }) {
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
            <li aria-hidden="true">/</li>
            <li><Link href="/#expertise" className="hover:text-white">What we build</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">{service.name}</li>
          </ol>
        </nav>
        <div data-sh-title className="will-change-transform">
          <h1>
            <span data-hero-fade style={{ ["--i" as string]: 1 }} className="kicker mb-4 block text-[0.85rem] text-white md:text-base">What we build</span>
            <span className="grand block max-w-6xl text-[clamp(2.6rem,6.6vw,6.75rem)] leading-[0.92]">
              <Split text={service.name} />
            </span>
          </h1>
          <p data-hero-fade style={{ ["--i" as string]: 3 }} className="kicker-sm mt-8 text-white/70">{service.kicker}</p>
        </div>
      </div>
    </section>
  );
}
