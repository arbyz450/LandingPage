"use client";
import { useRef } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { about } from "@/content/site";
import Lines from "./motion/Lines";
import Media, { mediaTag, resolveMedia } from "./media/Media";
import { Arrow, scrollToId } from "./Navbar";

const slot = { src: about.image, video: about.video, alt: about.imageAlt, drawing: about.drawing };
const film = resolveMedia(slot).kind === "film";
/**
 * Under the picture: "(Representative image)" on stock media, "(Illustrative
 * drawing)" on the drawing, or the firm's own caption on its own pictures.
 */
const caption = mediaTag(slot) ?? (about.photoCaption || null);

/**
 * The firm in brief. It slides up over the hero; the title rises line by line,
 * a hairline draws beneath it, and the picture grows from a thin strip at its
 * foot while settling from a slight zoom.
 */
export default function About() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => reveals(root.current!));
  }, root);

  return (
    <section ref={root} id="about" data-header="light" aria-labelledby="about-title" className="section-y relative z-10 bg-white">
      <div className="container-site grid gap-y-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
        <p data-fade className="label text-ink-3 lg:col-span-3 lg:row-start-1">({about.label})</p>

        {/* Five columns and a size that keeps each of the three lines whole on
            wide screens ("to the executive floor." is 12.7em); narrower, each
            line wraps in balance rather than leaving one word behind. */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-10 lg:self-end lg:pb-10 xl:mt-0">
          <h2 id="about-title" data-lines className="title text-balance text-[clamp(2rem,2.7vw,2.5rem)] leading-[1] tracking-[-0.01em] text-navy-900">
            <Lines lines={about.lines} />
          </h2>
          <span data-rule data-delay="0.3" aria-hidden="true" className="hair-left mb-0" />
        </div>

        {/* From 1280px: three columns, the figure between the title and the
            copy. From 1024px to 1279px it sits under the title, so the copy
            keeps a reading measure (about 45 characters, never a ribbon). */}
        <figure className="mt-4 lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:mt-4 xl:col-span-3 xl:col-start-6 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:pt-24">
          {/* Frameless: no radius or shadow. The pause control sits outside the
              settling layer, so the zoom never pushes it out of the frame. */}
          <div data-strip className="relative aspect-[4/5] overflow-hidden bg-navy-900">
            <div data-img className="absolute inset-0 will-change-transform">
              <Media
                {...slot}
                focal="50% 35%"
                sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 36vw, 100vw"
                toggle="external"
                className="absolute inset-0"
              />
            </div>
            {film && <span data-film-toggle-slot className="absolute bottom-2 right-2 z-[3] flex lg:bottom-4 lg:right-4" />}
          </div>
          {caption && <figcaption className="caps mt-4 leading-[1.4] text-ink-3">{caption}</figcaption>}
        </figure>

        <div className="mt-4 lg:col-span-6 lg:col-start-7 lg:row-span-3 lg:row-start-1 lg:mt-0 xl:col-span-4 xl:col-start-9 xl:row-span-2">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-fade data-delay={0.1 * i} className="body">{p}</p>
            ))}
          </div>
          <a
            data-fade
            data-delay="0.2"
            href="#process"
            onClick={(e) => { e.preventDefault(); scrollToId("#process"); }}
            className="link-caps mt-9"
          >
            How we work <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
