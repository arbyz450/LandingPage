"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useDeferredGSAP, MOTION, LARGE } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import { expertiseIntro, services, type Drawing } from "@/content/site";
import Lines, { titleLines } from "./motion/Lines";
import Photo, { hasMedia } from "./Photo";

const featured = services.slice(0, 3);
const others = services.slice(3);
const second: Record<Drawing, Drawing> = { elevation: "plan", section: "plan", plan: "section" };

/**
 * The disciplines. The first three are full plates, each with a large picture
 * that wipes up from below and a smaller one that grows from a strip; on large
 * screens they stack, each sliding over the last as the one beneath dims.
 */
export default function Expertise() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => reveals(root.current!));
    mm.add(LARGE, () => {
      const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]");
      scenes.slice(0, -1).forEach((scene, i) => {
        const cover = { trigger: scenes[i + 1], start: "top bottom", end: "top 12px", scrub: true };
        gsap.to(scene, { scale: 0.94, transformOrigin: "50% 0%", ease: "none", scrollTrigger: cover });
        gsap.to(scene.querySelector("[data-scene-dim]"), { opacity: 0.7, ease: "none", scrollTrigger: cover });
      });
    });
  }, root);

  return (
    <section ref={root} id="expertise" aria-labelledby="expertise-title" className="relative bg-white pb-3">
      <header data-header="light" className="container-site grid gap-10 pb-16 pt-28 md:pb-20 md:pt-40 lg:grid-cols-12 lg:pt-48">
        <div className="lg:col-span-8">
          <p data-fade className="label text-navy-900/60">({expertiseIntro.label})</p>
          <h2 id="expertise-title" data-lines className="title mt-8 text-display-xl text-navy-900">
            <Lines lines={expertiseIntro.lines} />
          </h2>
        </div>
        <p data-fade className="body-copy max-w-sm self-end lg:col-span-3 lg:col-start-10">{expertiseIntro.body}</p>
      </header>

      <div className="space-y-3">
        {featured.map((s, i) => {
          const media = hasMedia(s.image, s.imageAlt, s.video);
          return (
            <article
              key={s.slug}
              data-scene
              data-header="dark"
              aria-labelledby={`svc-${s.slug}`}
              className="plate lg:sticky lg:top-3 lg:h-[calc(100svh-24px)] lg:min-h-[620px]"
            >
              <div className="flex h-full flex-col lg:grid lg:grid-cols-12">
                {/* Pictures: the large one wipes up; the small one grows from a strip. */}
                <div className="relative aspect-[4/3] lg:order-2 lg:col-span-7 lg:col-start-6 lg:aspect-auto lg:h-full">
                  <div data-wipe className="absolute inset-0 lg:left-[18%]">
                    <div data-img className="absolute inset-0 will-change-transform">
                      <Photo src={s.image} video={s.video} drawing={s.drawing} alt={s.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0" />
                    </div>
                  </div>
                  <div data-strip data-delay="0.35" className="absolute bottom-[14%] left-0 hidden aspect-[4/5] w-[34%] overflow-hidden rounded-lg shadow-[0_30px_60px_-20px_rgba(4,11,24,0.8)] lg:block">
                    <div data-img className="absolute inset-0 will-change-transform">
                      <Photo drawing={second[s.drawing]} alt="" sizes="20vw" className="absolute inset-0" />
                    </div>
                  </div>
                  <p className="tiny absolute right-5 top-5 text-white/60 md:right-8 md:top-8">
                    {media ? s.photoCaption : "(Illustrative drawing)"}
                  </p>
                </div>

                <div className="relative flex flex-1 flex-col justify-between gap-10 p-6 pb-8 md:p-10 lg:order-1 lg:col-span-5 lg:p-12 lg:pt-28">
                  <p data-fade className="label text-azure-light">({String(i + 1).padStart(2, "0")}) {s.kicker}</p>
                  <div>
                    <h3 id={`svc-${s.slug}`} data-lines className="title text-display-lg">
                      <Lines lines={titleLines(s.name)} />
                    </h3>
                    <p data-fade data-delay="0.15" className="mt-6 max-w-md text-[0.95rem] leading-[1.75] text-white/75">{s.summary}</p>
                    <Link data-fade data-delay="0.3" href={`/services/${s.slug}`} className="pill-light mt-8">
                      Explore<span className="sr-only"> {s.name}</span>
                    </Link>
                  </div>
                </div>
              </div>
              <div data-scene-dim aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-navy-950 opacity-0" />
            </article>
          );
        })}
      </div>

      {others.length > 0 && (
        <div data-header="light" className="container-site pb-16 pt-20 md:pt-28">
          <ul>
            {others.map((s, i) => (
              <li key={s.slug} className="relative">
                <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
                <Link href={`/services/${s.slug}`} className="group grid items-baseline gap-3 py-10 md:grid-cols-12 md:gap-10">
                  <span className="label text-navy-900/60 md:col-span-3">({String(featured.length + i + 1).padStart(2, "0")}) {s.kicker}</span>
                  <span className="md:col-span-8">
                    <h3 className="title flex items-center justify-between gap-6 text-display-md text-navy-900 transition-colors group-hover:text-cobalt">
                      {s.name}
                      <span aria-hidden="true" className="font-sans text-xl transition-transform duration-500 ease-expo group-hover:translate-x-2">→</span>
                    </h3>
                    <span className="body-copy mt-3 block max-w-xl">{s.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="relative">
              <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
              <Link href="/services" className="tiny inline-flex min-h-[44px] items-center gap-3 pt-8 text-navy-900/70 transition-colors hover:text-navy-900">
                All services <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </section>
  );
}
