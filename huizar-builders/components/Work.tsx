"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { projects, audiences, audiencesIntro, type Drawing } from "@/content/site";
import Lines from "./motion/Lines";
import Photo from "./Photo";

type Card = { key: string; label: string; title: string; text: string; image: string; video?: string; drawing: Drawing; alt: string; href?: string; linkLabel?: string };

// Real, completed projects take over this section as soon as they are added.
// Until then it sets out who the firm builds for, each linked to the service
// that fits, so nothing on the page is invented.
const usingProjects = projects.length > 0;
const cards: Card[] = usingProjects
  ? projects.map((p) => ({ key: p.name, label: p.type, title: p.name, text: p.details, image: p.image, drawing: "elevation", alt: p.imageAlt }))
  : audiences.map((a) => ({ key: a.key, label: a.label, title: a.title, text: a.text, image: "", drawing: a.drawing, alt: "", href: a.href, linkLabel: a.linkLabel }));

// How far below its resting place each card starts, so they rise at different speeds.
const RISE = [140, 40, 190, 90, 160, 60];

/**
 * Who the firm builds for (or, once there are any, its projects): a large
 * centred title over a row of plates that rise at different speeds, then
 * scroll sideways. Numbered stops jump to each.
 */
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  // Which card is first in view, read once per frame while the row scrolls.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      const items = Array.from(el.children) as HTMLElement[];
      const step = items[1] ? items[1].offsetLeft - items[0].offsetLeft : 1;
      const i = max > 0 && el.scrollLeft >= max - 2 ? items.length - 1 : Math.round(el.scrollLeft / step);
      setIndex((prev) => (prev === i ? prev : Math.min(items.length - 1, i)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); el.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const jump = (i: number) => {
    const el = track.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft, behavior: "smooth" });
  };

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      reveals(root.current!);
      gsap.utils.toArray<HTMLElement>("[data-work-card]").forEach((card, i) => {
        gsap.fromTo(card, { y: RISE[i % RISE.length] }, {
          y: 0, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: 0.8 },
        });
      });
    });
  }, root);

  return (
    <section ref={root} id="work" data-header="dark" aria-labelledby="work-title" className="plate py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_0%,#173a74_0%,rgba(7,22,48,0)_70%)]" />
      <div className="container-site relative flex items-center justify-between gap-6">
        <p data-fade className="label text-azure-light">({usingProjects ? "Selected work" : audiencesIntro.label})</p>
        <div data-fade className="flex items-center" role="group" aria-label="Go to card">
          {cards.map((c, i) => (
            <button
              key={c.key}
              type="button"
              onClick={() => jump(i)}
              aria-label={`Show ${c.title}`}
              aria-current={index === i || undefined}
              className={`label flex h-11 min-w-[2.75rem] items-center justify-center transition-colors ${index === i ? "text-white" : "text-white/45 hover:text-white/80"}`}
            >
              ({i + 1})
            </button>
          ))}
        </div>
      </div>

      <h2 id="work-title" data-lines className="title relative z-10 mx-auto mt-14 px-6 text-center text-display-xl md:mt-16 lg:-mb-14">
        <Lines lines={usingProjects ? ["Selected", "*work*"] : audiencesIntro.lines} />
      </h2>

      <ul
        ref={track}
        className="no-scrollbar relative mt-12 flex snap-x snap-mandatory scroll-pl-6 gap-4 overflow-x-auto px-6 pb-40 -mb-40 md:scroll-pl-12 md:gap-6 md:px-12 lg:mt-0"
      >
        {cards.map((c, i) => {
          const body = (
            <>
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Photo src={c.image} video={c.video} drawing={c.drawing} alt={c.alt} sizes="(min-width: 1024px) 26vw, 80vw"
                  className="absolute inset-0 transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.04]" />
              </div>
              <p className="label mt-6 text-azure-light">{c.label}</p>
              <h3 className="title mt-3 text-display-sm">{c.title}</h3>
              <p className="mt-3 max-w-sm text-[0.92rem] leading-relaxed text-white/70">{c.text}</p>
              {c.linkLabel && (
                <p className="tiny mt-5 inline-flex items-center gap-3 border-b border-white/30 pb-1 text-white/85 transition-colors group-hover:border-white">
                  {c.linkLabel} <span aria-hidden="true">→</span>
                </p>
              )}
            </>
          );
          return (
            <li key={c.key} data-work-card className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[26vw]">
              {c.href ? <Link href={c.href} className="group block">{body}</Link> : <div className="group">{body}</div>}
            </li>
          );
        })}
        <li aria-hidden="true" className="w-px shrink-0" />
      </ul>

      <p data-fade className="container-site relative mt-16 max-w-xl text-center text-[0.95rem] leading-relaxed text-white/70 md:mt-20">
        {usingProjects ? "A selection of completed work. More is available in a private presentation." : audiencesIntro.body}
      </p>
    </section>
  );
}
