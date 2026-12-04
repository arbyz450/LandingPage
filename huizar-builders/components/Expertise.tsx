"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { expertiseIntro, services } from "@/content/site";
import Split from "./motion/Split";
import Photo, { hasPhoto } from "./Photo";

const featured = services.slice(0, 3);
const others = services.slice(3);

/** The disciplines, set as alternating editorial plates that link to each service page. */
export default function Expertise() {
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.from("[data-exp-title] [data-word]", {
        yPercent: 110, stagger: 0.05, duration: 1.4,
        scrollTrigger: { trigger: "[data-exp-title]", start: "top 80%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-feature]").forEach((f, i) => {
        const clip = f.querySelector("[data-clip]");
        gsap.fromTo(clip, { clipPath: i % 2 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut",
          scrollTrigger: { trigger: f, start: "top 70%" },
        });
        gsap.fromTo(f.querySelector("[data-img]"), { yPercent: -7, scale: 1.14 }, {
          yPercent: 7, scale: 1.02, ease: "none",
          scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.from(f.querySelectorAll("[data-fade]"), {
          y: 26, autoAlpha: 0, stagger: 0.07, duration: 1.2,
          scrollTrigger: { trigger: f, start: "top 65%" },
        });
      });
      gsap.fromTo("[data-other-rule]", { scaleX: 0 }, {
        scaleX: 1, duration: 1.6, stagger: 0.1, ease: "expo.inOut",
        scrollTrigger: { trigger: "[data-others]", start: "top 80%" },
      });
    });
  }, root);

  return (
    <section ref={root} id="expertise" aria-labelledby="expertise-title" className="section-y bg-white">
      <div className="container-site">
        <header className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="kicker text-cobalt">{expertiseIntro.kicker}</p>
            <h2 id="expertise-title" data-exp-title className="display mt-5 text-display-lg text-navy-900">
              <Split text={expertiseIntro.title} />
            </h2>
          </div>
          <p className="body-copy self-end lg:col-span-5 lg:col-start-8">{expertiseIntro.body}</p>
        </header>

        <div className="mt-16 md:mt-24">
          {featured.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={s.slug} data-feature className="grid items-center gap-10 border-t border-rule py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-5 lg:row-start-1 ${flip ? "lg:col-start-1" : "lg:col-start-8"}`}>
                  <p data-fade className="fig">{String(i + 1).padStart(2, "0")} <span className="mx-2">/</span> {s.kicker}</p>
                  <h3 data-fade className="display mt-4 text-display-md text-navy-900">
                    <Link href={`/services/${s.slug}`} className="transition-colors hover:text-cobalt">{s.name}</Link>
                  </h3>
                  <p data-fade className="body-copy mt-6">{s.summary}</p>
                  <ul data-fade className="mt-8 border-t border-rule">
                    {s.scope.slice(0, 4).map((item) => (
                      <li key={item} className="flex gap-4 border-b border-rule py-3 text-[0.95rem] text-ink/80">
                        <span aria-hidden="true" className="mt-[0.6em] h-px w-4 shrink-0 bg-cobalt" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link data-fade href={`/services/${s.slug}`} className="arrow-link mt-8">
                    Explore {s.name} <span aria-hidden="true" className="text-cobalt">→</span>
                  </Link>
                </div>
                <figure className={`lg:col-span-7 lg:row-start-1 ${flip ? "lg:col-start-6" : "lg:col-start-1"}`}>
                  <div data-clip className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                    <div data-img className="absolute inset-0 will-change-transform">
                      <Photo src={s.image} drawing={s.drawing} alt={s.imageAlt} sizes="(min-width: 1024px) 55vw, 100vw" className="absolute inset-0" />
                    </div>
                  </div>
                  <figcaption className="fig mt-4 flex justify-between gap-6">
                    <span>Fig. {String(i + 2).padStart(2, "0")}</span>
                    <span>{hasPhoto(s.image, s.imageAlt) ? s.photoCaption : `Illustrative drawing · ${s.caption}`}</span>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>

        {others.length > 0 && (
          <div data-others className="grid gap-x-12 md:grid-cols-2">
            {others.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group relative block py-10">
                <span data-other-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-rule" />
                <p className="fig">{String(featured.length + i + 1).padStart(2, "0")} <span className="mx-2">/</span> {s.kicker}</p>
                <h3 className="display mt-3 flex items-center justify-between gap-6 text-display-sm text-navy-900 transition-colors group-hover:text-cobalt">
                  {s.name}
                  <span aria-hidden="true" className="text-cobalt transition-transform duration-500 ease-expo group-hover:translate-x-2">→</span>
                </h3>
                <p className="body-copy mt-3 max-w-lg">{s.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
