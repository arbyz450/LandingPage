"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { resolveMedia, tagFor } from "@/lib/media";
import { expertiseIntro, services, type Drawing } from "@/content/site";
import Lines, { titleLines } from "./motion/Lines";
import { revealFocusable } from "./motion/revealFocusable";
import Media from "./media/Media";
import { Tag } from "./media/parts";

const featured = services.slice(0, 3);
const others = services.slice(3);
/** The inset's drawing while no detail picture exists: a different sheet from the large one. */
const second: Record<Drawing, Drawing> = { elevation: "plan", section: "plan", plan: "section" };
const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * One tag for a plate's two pictures, set where the spec puts the drawing tag
 * (top right of the large picture), so neither is taken for the firm's own work:
 * "(Representative image)" when both are stock, "(Illustrative drawing)" when
 * both are drawings, and both named when they differ. The firm's own pictures
 * carry no tag.
 */
function plateTag(main: string | null, inset: string | null) {
  if (!inset || inset === main) return main;
  const detail = `inset: ${inset.slice(1, -1).toLowerCase()}`;
  return main ? `${main.slice(0, -1)} · ${detail})` : `(${detail[0].toUpperCase()}${detail.slice(1)})`;
}

/**
 * What we build. A centred title block, then the first three disciplines as
 * navy plates (a large picture wipes up, a matted detail grows from a strip
 * over it); from 1024px they stack, each sliding over the last while the one
 * beneath shrinks, dims and pauses its film. The rest follow as plain rows.
 */
export default function Expertise() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => {
      reveals(el);
      return revealFocusable(el);
    });

    // The stack. Covering is state as well as motion: a covered plate pauses
    // its film (data-covered) even with reduced motion, where the plates
    // still stack as plain sticky layout.
    mm.add({ large: "(min-width: 1024px)", motion: MOTION }, (ctx) => {
      if (!ctx.conditions?.large) return;
      const motion = !!ctx.conditions.motion;
      const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]", el);
      const covers = scenes.slice(0, -1).map((scene, i) => {
        let covered = false;
        const cover = (on: boolean) => {
          if (on === covered) return;
          covered = on;
          if (on) scene.setAttribute("data-covered", "true");
          else scene.removeAttribute("data-covered");
        };
        const trigger: ScrollTrigger.Vars = {
          trigger: scenes[i + 1],
          start: "top bottom",
          end: "top 12px",
          onUpdate: (self) => cover(self.progress > 0.9),
          onLeave: () => cover(true),
          onLeaveBack: () => cover(false),
        };
        if (!motion) return ScrollTrigger.create(trigger);
        return gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { ...trigger, scrub: true } })
          .to(scene, { scale: 0.94, transformOrigin: "50% 0%" }, 0)
          .to(scene.querySelector("[data-scene-dim]"), { opacity: 0.7 }, 0).scrollTrigger!;
      });

      // Focus is never left under the next plate (WCAG 2.4.11). Once the
      // browser has scrolled the focused control into view (next frame), if
      // the next plate still lies over it, scroll back to where its plate is
      // whole: the point at which the next plate is about to enter.
      const onFocus = (e: FocusEvent) => {
        const target = e.target as HTMLElement;
        const scene = target.closest<HTMLElement>("[data-scene]");
        const i = scene ? scenes.indexOf(scene) : -1;
        const st = covers[i];
        if (!st) return;
        requestAnimationFrame(() => {
          if (document.activeElement !== target) return;
          if (scenes[i + 1].getBoundingClientRect().top >= target.getBoundingClientRect().bottom) return;
          const lenis = (window as Window & { __lenis?: { scrollTo: (y: number, o?: { immediate?: boolean; force?: boolean }) => void } }).__lenis;
          if (lenis) lenis.scrollTo(st.start, { immediate: true, force: true });
          else window.scrollTo(0, st.start);
        });
      };
      el.addEventListener("focusin", onFocus);
      return () => {
        el.removeEventListener("focusin", onFocus);
        scenes.forEach((s) => s.removeAttribute("data-covered"));
      };
    });
  }, root);

  return (
    <section ref={root} id="expertise" aria-labelledby="expertise-title" className="relative bg-white pb-3">
      <header data-header="light" className="container-site pb-20 pt-28 text-center md:pt-40">
        <p data-fade className="label text-ink-3">({expertiseIntro.label})</p>
        <h2 id="expertise-title" data-lines className="title mt-8 text-balance text-display-xl text-navy-900">
          <Lines lines={expertiseIntro.lines} />
        </h2>
        <span data-rule aria-hidden="true" className="hair" />
        <p data-fade className="lead mx-auto max-w-[36rem] text-balance text-ink-2">{expertiseIntro.body}</p>
        <Link data-fade-focus data-delay="0.15" href="/services" className="btn btn-satin mt-9">
          All services
        </Link>
      </header>

      <div className="space-y-3">
        {featured.map((s, i) => {
          const main = resolveMedia({ src: s.image, video: s.video, alt: s.imageAlt, drawing: s.drawing });
          const inset = resolveMedia({ src: s.detailImage, alt: s.detailImageAlt, drawing: second[s.drawing] }, { film: "still" });
          const mainTag = tagFor(main);
          const label = plateTag(mainTag, tagFor(inset)) ?? (s.photoCaption || null);
          return (
            <article
              key={s.slug}
              data-scene
              data-header="dark"
              aria-labelledby={`svc-${s.slug}`}
              className="plate bg-plate lg:sticky lg:top-3 lg:h-[calc(100svh-24px)] lg:min-h-[640px]"
            >
              <div className="flex h-full flex-col lg:grid lg:grid-cols-12">
                <div className="relative flex flex-1 flex-col justify-between gap-10 p-6 pb-8 md:p-10 lg:col-span-5 lg:p-12 lg:pt-28">
                  <p data-fade className="label leading-[1.4] text-azure-light">({num(i)}) {s.kicker}</p>
                  <div>
                    <h3 id={`svc-${s.slug}`} data-lines className="title text-display-lg">
                      <Lines lines={titleLines(s.name)} />
                    </h3>
                    <p data-fade data-delay="0.15" className="body mt-6 max-w-[28rem]">{s.summary}</p>
                    <Link data-fade-focus data-delay="0.3" href={`/services/${s.slug}`} className="btn btn-ice mt-8">
                      Explore<span className="sr-only"> {s.name}</span>
                    </Link>
                  </div>
                </div>

                {/* Pictures (first on phones): the large one wipes up; the matted detail grows from a strip over it. */}
                <div className="relative order-first aspect-[4/3] lg:order-none lg:col-span-7 lg:col-start-6 lg:aspect-auto lg:h-full">
                  <div data-wipe className="absolute inset-0 overflow-hidden lg:left-[18%]">
                    <div data-img className="absolute inset-0 will-change-transform">
                      <Media
                        src={s.image}
                        video={s.video}
                        alt={s.imageAlt}
                        drawing={s.drawing}
                        sizes="(min-width: 1024px) 48vw, 100vw"
                        toggle="external"
                        className="absolute inset-0"
                      />
                    </div>
                    {/* Outside the drifting layer, so the tag and the pause button hold still. */}
                    {label && <Tag label={label} onMedia={main.kind !== "drawing"} />}
                    {main.kind === "film" && (
                      <span data-film-toggle-slot className="absolute bottom-2 right-2 z-[3] flex lg:bottom-4 lg:right-4" />
                    )}
                  </div>
                  {/* An 8px navy mat (a border, which the strip's clip-path keeps; an outline would be clipped). */}
                  <div
                    data-strip
                    data-delay="0.35"
                    className="absolute bottom-[14%] left-0 hidden aspect-[4/5] w-[34%] overflow-hidden border-8 border-navy-900 bg-navy-900 lg:block"
                  >
                    <div data-img className="absolute inset-0 will-change-transform">
                      <Media
                        src={s.detailImage}
                        alt={s.detailImageAlt ?? ""}
                        drawing={second[s.drawing]}
                        film="still"
                        sizes="(min-width: 1024px) 16vw, 1px"
                        className="absolute inset-0"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div data-scene-dim aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-navy-950 opacity-0" />
            </article>
          );
        })}
      </div>

      {others.length > 0 && (
        <div data-header="light" className="container-site pb-16 pt-20">
          <ul>
            {others.map((s, i) => (
              <li key={s.slug} className="relative">
                <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
                <Link href={`/services/${s.slug}`} className="group grid gap-4 py-10 md:grid-cols-12 md:items-baseline md:gap-x-10">
                  <div className="label leading-[1.4] text-ink-3 md:col-span-3">({num(featured.length + i)}) {s.kicker}</div>
                  <div className="md:col-span-9">
                    <div className="flex items-center justify-between gap-6">
                      <h3 className="title text-display-md text-navy-900 transition-colors duration-500 ease-expo group-hover:text-cobalt group-focus-visible:text-cobalt">
                        {s.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-sans text-xl text-navy-900 transition-[transform,color] duration-500 ease-expo group-hover:translate-x-2 group-hover:text-cobalt group-focus-visible:translate-x-2 group-focus-visible:text-cobalt"
                      >
                        →
                      </span>
                    </div>
                    <p className="body mt-4">{s.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
            <li className="relative">
              <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
              <Link href="/services" className="link-caps group mt-8">
                All services
                {/* An inline-block inside the flex item: the underline runs under the words only. */}
                <span aria-hidden="true"><span className="inline-block transition-transform duration-500 ease-expo group-hover:translate-x-1">→</span></span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </section>
  );
}
