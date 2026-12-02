"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION, DESKTOP } from "@/lib/gsap";
import Photo from "./Photo";
import { residences } from "@/content/site";

/**
 * Desktop: the section pins and the residences travel sideways as you scroll,
 * each photograph drifting inside its frame. Mobile: a simple vertical list.
 */
export default function Residences() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root.current!);

    mm.add(DESKTOP, () => {
      const distance = () => track.current!.scrollWidth - window.innerWidth;
      const move = gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const n = Math.min(residences.length, Math.max(1, Math.ceil(self.progress * residences.length + 0.0001)));
            if (counter.current) counter.current.textContent = String(n).padStart(2, "0");
          },
        },
      });
      gsap.to("[data-res-bar]", {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
      });

      // Each photo slides within its frame, opposite to the direction of travel.
      gsap.utils.toArray<HTMLElement>("[data-res-img]").forEach((img) => {
        gsap.fromTo(img, { xPercent: -12 }, {
          xPercent: 12, ease: "none",
          scrollTrigger: { trigger: img.parentElement, containerAnimation: move, start: "left right", end: "right left", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-res-meta]").forEach((m) => {
        gsap.from(m.children, {
          y: 30, autoAlpha: 0, stagger: 0.06, duration: 1,
          scrollTrigger: { trigger: m, containerAnimation: move, start: "left 85%" },
        });
      });
    });

    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-res-card]").forEach((card) => {
        gsap.from(card, { y: 60, autoAlpha: 0, duration: 1.2, scrollTrigger: { trigger: card, start: "top 88%" } });
      });
    });

    mm.add(MOTION, () => {
      gsap.from("[data-res-intro] [data-word]", {
        yPercent: 115, stagger: 0.06, duration: 1.4,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="residences" className="relative overflow-hidden bg-navy-950 text-white motion-reduce:overflow-x-auto">
      <div ref={track} className="flex flex-col gap-20 px-6 py-28 md:h-[100svh] md:w-max md:flex-row md:items-center md:gap-[4vw] md:px-[6vw] md:py-0">
        <div data-res-intro className="shrink-0 md:w-[34vw]">
          <p className="eyebrow mb-8 flex items-center gap-4 text-azure-light">
            <span className="h-px w-10 bg-azure-light" /> Selected Residences
          </p>
          <h2 className="display text-[15vw] md:text-[7vw]">
            {["Recent", "work"].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <span data-word className={`inline-block ${i === 1 ? "italic text-azure-light" : ""}`}>{w}</span>
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-sm leading-relaxed text-white/60">
            A selection of completed homes. Out of respect for our clients&apos; privacy, further work is
            shown privately during consultation.
          </p>
          <div className="mt-12 hidden items-center gap-6 md:flex">
            <span className="font-serif text-2xl tabular-nums">
              <span ref={counter}>01</span>
              <span className="text-white/30"> / {String(residences.length).padStart(2, "0")}</span>
            </span>
            <span className="h-px w-40 bg-white/15">
              <span data-res-bar className="block h-px origin-left scale-x-0 bg-azure-light" />
            </span>
          </div>
        </div>

        {residences.map((r, i) => (
          <article
            key={r.name}
            data-res-card
            data-cursor="View"
            className={`group shrink-0 md:w-[38vw] ${i % 2 === 1 ? "md:mt-[18vh]" : "md:-mt-[10vh]"}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm md:aspect-auto md:h-[62vh]">
              <div data-res-img className="absolute -inset-x-[14%] inset-y-0 will-change-transform">
                <Photo
                  src={r.image}
                  drawing={i % 2 ? "plan" : "elevation"}
                  label={`${r.name}, ${r.location}`}
                  className="h-full w-full transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.05]"
                />
              </div>
              <span className="eyebrow absolute left-5 top-5 rounded-full bg-white/10 px-3 py-1.5 text-[0.58rem] backdrop-blur-md">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div data-res-meta className="mt-6 flex flex-col gap-3 border-b border-white/15 pb-5 md:flex-row md:items-end md:justify-between md:gap-6">
              <div>
                <h3 className="font-serif text-3xl md:text-4xl">{r.name}</h3>
                <p className="mt-2 text-sm text-white/50">{r.details}</p>
              </div>
              <p className="eyebrow shrink-0 text-azure-light">{r.location}</p>
            </div>
          </article>
        ))}

        <div className="flex shrink-0 flex-col justify-center md:w-[30vw]">
          <p className="display text-5xl md:text-[4.2vw]">
            More, <em className="italic text-azure-light">in private.</em>
          </p>
          <p className="mt-6 max-w-xs leading-relaxed text-white/60">
            Many of our clients prefer discretion. We are glad to walk you through additional homes in person.
          </p>
          <a href="#inquire" className="btn-ghost mt-10 self-start">Request a viewing</a>
        </div>
      </div>
    </section>
  );
}
