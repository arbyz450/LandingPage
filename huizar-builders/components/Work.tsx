"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { projects, audiences, audiencesIntro, type Drawing } from "@/content/site";
import Photo from "./Photo";

type Card = { key: string; label: string; title: string; text: string; image: string; drawing: Drawing; alt: string; href?: string; linkLabel?: string };

// Real, completed projects take over this section as soon as they are added.
// Until then it sets out who the firm builds for, each linked to the service
// that fits, so nothing on the page is invented.
const usingProjects = projects.length > 0;
const cards: Card[] = usingProjects
  ? projects.map((p) => ({ key: p.name, label: p.type, title: p.name, text: p.details, image: p.image, drawing: "elevation", alt: p.imageAlt }))
  : audiences.map((a) => ({ key: a.key, label: a.label, title: a.title, text: a.text, image: "", drawing: a.drawing, alt: "", href: a.href, linkLabel: a.linkLabel }));

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [edge, setEdge] = useState<{ start: boolean; end: boolean }>({ start: true, end: false });

  // Read the scroll position once per frame; the bar is moved directly, and
  // React re-renders only when the counter or an end stop actually changes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      bar.current?.style.setProperty("transform", `scaleX(${Math.max(0.08, p)})`);
      const first = el.firstElementChild as HTMLElement | null;
      const step = first ? first.offsetWidth + 20 : 1;
      const start = p <= 0.001, end = max <= 0 || p >= 0.999;
      // At the far end the last card is in view, so the counter shows it.
      const i = end && max > 0 ? cards.length - 1 : Math.min(cards.length - 1, Math.round(el.scrollLeft / step));
      setIndex((prev) => (prev === i ? prev : i));
      setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + 20), behavior: "smooth" });
  };

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.from("[data-work-card]", {
        x: 140, autoAlpha: 0, duration: 1.6, stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 60%" },
      });
      gsap.from("[data-work-fade]", {
        y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });
    });
  }, root);

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="section-y overflow-hidden bg-navy-950 text-white">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-3">
          <p data-work-fade className="kicker text-azure-light">{usingProjects ? "Selected work" : audiencesIntro.kicker}</p>
          <h2 id="work-title" data-work-fade className="display mt-3 text-display-lg">
            {usingProjects ? "Projects" : audiencesIntro.title}
          </h2>
          <p data-work-fade className="mt-6 max-w-xs text-[0.98rem] leading-relaxed text-white/70">
            {usingProjects
              ? "A selection of completed work. More is available in a private presentation."
              : audiencesIntro.body}
          </p>
          <div data-work-fade className="mt-10 flex items-center gap-3 lg:mt-auto">
            <button type="button" onClick={() => move(-1)} aria-label="Previous" disabled={edge.start}
              className="flex h-12 w-12 items-center justify-center border border-white/25 transition-colors hover:border-white hover:bg-white hover:text-navy-900 disabled:pointer-events-none disabled:opacity-30">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next" disabled={edge.end}
              className="flex h-12 w-12 items-center justify-center border border-white/25 transition-colors hover:border-white hover:bg-white hover:text-navy-900 disabled:pointer-events-none disabled:opacity-30">
              <span aria-hidden="true">→</span>
            </button>
            <span className="kicker-sm ml-4 tabular-nums text-white/60" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-6 h-px w-full max-w-[14rem] bg-white/15" aria-hidden="true">
            <div ref={bar} className="h-full origin-left bg-azure-light transition-transform duration-300" style={{ transform: "scaleX(0.08)" }} />
          </div>
        </div>

        <div className="bleed-right min-w-0 lg:col-span-9">
          <ul ref={track} className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-pl-6 gap-5 md:scroll-pl-12 lg:scroll-pl-0 overflow-x-auto px-6 pb-2 md:-mx-12 md:px-12 lg:mx-0 lg:pl-0 lg:pr-12">
            {cards.map((c, i) => {
              const body = (
                <>
                  <div className={`relative overflow-hidden bg-navy-900 ${usingProjects ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
                    <Photo src={c.image} drawing={c.drawing} alt={c.alt} sizes="(min-width: 1024px) 30vw, 80vw"
                      className="absolute inset-0 transition-transform duration-[1.4s] ease-expo group-hover:scale-105" />
                    <span className="kicker-sm absolute left-5 top-5 text-white/80">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="border-x border-b border-white/10 bg-navy-900/60 p-6">
                    <p className="kicker-sm text-azure-light">{c.label}</p>
                    <h3 className="mt-2 font-serif text-[1.45rem] leading-snug">{c.title}</h3>
                    <p className="mt-3 text-[0.92rem] leading-relaxed text-white/70">{c.text}</p>
                    {c.linkLabel && (
                      <p className="kicker-sm mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-white/85">
                        {c.linkLabel}
                        <span aria-hidden="true" className="text-azure-light transition-transform duration-500 ease-expo group-hover:translate-x-1">→</span>
                      </p>
                    )}
                  </div>
                </>
              );
              return (
                <li key={c.key} data-work-card className="w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[min(30vw,30rem)]">
                  {c.href ? <Link href={c.href} className="group block">{body}</Link> : <div className="group">{body}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
