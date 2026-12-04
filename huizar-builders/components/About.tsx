"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { about } from "@/content/site";
import Lines from "./motion/Lines";
import Photo, { hasMedia } from "./Photo";
import { scrollToId } from "./Navbar";

/**
 * The firm in brief. It slides up over the hero; the title rises line by line
 * and the picture grows from a thin strip at its foot.
 */
export default function About() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => reveals(root.current!));
  }, root);

  const media = hasMedia(about.image, about.imageAlt, about.video);

  return (
    <section ref={root} id="about" data-header="light" aria-labelledby="about-title" className="section-y relative z-10 bg-white">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
        <p data-fade className="label text-navy-900/60 lg:col-span-3 lg:row-start-1">({about.label})</p>

        <h2 id="about-title" data-lines className="title text-[clamp(2rem,3.3vw,3.5rem)] leading-[1] tracking-[-0.01em] text-navy-900 lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-end lg:pb-10">
          <Lines lines={about.lines} />
        </h2>

        <figure className="lg:col-span-4 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:pt-24">
          <div data-strip className="relative aspect-[4/5] overflow-hidden rounded-xl bg-navy-900">
            <div data-img className="absolute inset-0 will-change-transform">
              <Photo src={about.image} video={about.video} drawing={about.drawing} alt={about.imageAlt} sizes="(min-width: 1024px) 34vw, 100vw" className="absolute inset-0" />
            </div>
          </div>
          <figcaption className="tiny mt-4 text-navy-900/60">
            {media ? about.photoCaption : "(Illustrative drawing)"}
          </figcaption>
        </figure>

        <div className="lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-fade data-delay={0.1 * i} className="body-copy text-[0.95rem]">{p}</p>
            ))}
          </div>
          <a
            data-fade
            data-delay="0.2"
            href="#process"
            onClick={(e) => { e.preventDefault(); scrollToId("#process"); }}
            className="pill-line-dark mt-9"
          >
            How we work
          </a>
        </div>
      </div>
    </section>
  );
}
