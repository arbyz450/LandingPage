"use client";
import { useId, useRef, useState } from "react";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { site } from "@/content/site";
import Lines from "./motion/Lines";
import Media, { mediaTag, resolveMedia, type DrawingName } from "./media/Media";
import { scrollToId } from "./Navbar";

type Item = { q: string; a: string };

/** The square picture beside the questions (home only), a slot as in content/site.ts. */
export type FaqMedia = { image?: string; video?: string; imageAlt: string; drawing?: DrawingName };

type Props = {
  items: Item[];
  title: string[];
  id?: string;
  /** Optional: without it (service pages) the left column has no figure. */
  media?: FaqMedia;
};

/**
 * Questions: a hairline accordion with a rotating plus, beside the title, one
 * satin call to action and (home, >= 1024px) a square picture with a satin
 * block peeking from its top-left corner. Every answer is in the server HTML;
 * closed answers are collapsed and hidden from assistive technology.
 */
export default function Faq({ items, title, id = "faq", media }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const root = useRef<HTMLElement>(null);

  const slot = media ? { src: media.image, video: media.video, alt: media.imageAlt, drawing: media.drawing ?? "plan" } : null;
  const film = slot ? resolveMedia(slot).kind === "film" : false;
  /** "(Representative image)" on stock media, "(Illustrative drawing)" on the drawing. */
  const caption = slot ? mediaTag(slot) : null;

  useDeferredGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => {
      const off = reveals(el);
      // The rules draw left to right, one after another.
      const list = el.querySelector("[data-acc]");
      if (list) {
        gsap.fromTo(list.querySelectorAll("[data-acc-rule]"), { scaleX: 0 }, {
          scaleX: 1, duration: 1.6, ease: "expo.inOut", stagger: 0.05,
          scrollTrigger: { trigger: list, start: "top 85%" },
        });
      }
      // The satin block grows out from the left while the picture strip-grows.
      const block = el.querySelector("[data-offset]");
      if (block) {
        gsap.fromTo(block, { scaleX: 0 }, {
          scaleX: 1, duration: 1.2, ease: "expo.out", delay: 0.2,
          scrollTrigger: { trigger: block.parentElement ?? block, start: "top 75%" },
        });
      }
      return off;
    });
  }, root);

  return (
    <section ref={root} id={id} data-header="light" aria-labelledby={`${base}-title`} className="section-y bg-white">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-fade className="label text-ink-3">(Questions)</p>
          {/* 13em holds "QUESTIONS OWNERS ASK" (12.1em) on one line. */}
          <h2 id={`${base}-title`} data-lines className="title mt-8 max-w-[13em] text-balance text-display-md text-navy-900">
            <Lines lines={title} />
          </h2>
          <span data-rule data-delay="0.3" aria-hidden="true" className="hair-left" />
          <a
            data-fade
            data-delay="0.2"
            href="#inquire"
            onClick={(e) => {
              if (!document.querySelector("#inquire")) return;
              e.preventDefault();
              scrollToId("#inquire");
            }}
            className="btn btn-satin"
          >
            {site.cta}
          </a>

          {slot && (
            <figure className="mt-16 hidden max-w-[28rem] lg:block">
              <div className="relative pl-5 pt-5">
                {/* The offset block: satin, 34% x 30%, behind the picture's corner. */}
                <span data-offset aria-hidden="true" className="offset-block" />
                {/* Frameless square. The pause control sits outside the settling
                    layer, so the zoom never pushes it out of the frame. */}
                <div data-strip className="relative aspect-square overflow-hidden bg-navy-900">
                  <div data-img className="absolute inset-0 will-change-transform">
                    <Media {...slot} sizes="28rem" toggle="external" className="absolute inset-0" />
                  </div>
                  {film && <span data-film-toggle-slot className="absolute bottom-2 right-2 z-[3] flex lg:bottom-4 lg:right-4" />}
                </div>
              </div>
              {caption && <figcaption className="caps mt-4 leading-[1.4] text-ink-3">{caption}</figcaption>}
            </figure>
          )}
        </div>

        <div data-acc className="lg:col-span-6 lg:col-start-7">
          <ul>
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} data-fade className="relative">
                  <span data-acc-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
                  <h3>
                    <button
                      type="button"
                      id={`${base}-q${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`${base}-a${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex min-h-[44px] w-full items-start justify-between gap-8 py-7 text-left"
                    >
                      <span className="faq-q text-navy-900 transition-colors duration-500 ease-expo [@media(hover:hover)]:group-hover:text-cobalt">
                        {f.q}
                      </span>
                      {/* 12px plus from two 1px bars; open, the upright turns and folds into a minus. */}
                      <span aria-hidden="true" className="relative mt-[0.43rem] block h-3 w-3 shrink-0 md:mt-[0.55rem]">
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-navy-900" />
                        <span
                          className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-navy-900 transition-transform duration-500 ease-expo ${
                            isOpen ? "rotate-90 scale-y-0" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                  {/* A region (named by its question) only while open, so closed
                      answers do not crowd the page's landmarks. */}
                  <div
                    id={`${base}-a${i}`}
                    {...(isOpen ? { role: "region", "aria-labelledby": `${base}-q${i}` } : {})}
                    className="acc"
                    data-open={isOpen}
                  >
                    {/* Closed: hidden once the panel has folded (.6s), so it is
                        skipped by screen readers but stays in the page source. */}
                    <div className={isOpen ? "visible" : "invisible transition-[visibility] duration-0 delay-[600ms]"}>
                      <p className="body max-w-[38rem] pb-8">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          {/* The closing rule after the last question. */}
          <span data-acc-rule aria-hidden="true" className="block h-px origin-left bg-navy-900/15" />
        </div>
      </div>
    </section>
  );
}
