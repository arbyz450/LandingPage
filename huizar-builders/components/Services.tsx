import Reveal from "./Reveal";
import { services } from "@/content/site";

export default function Services() {
  return (
    <section id="services" className="bg-sand py-28 md:py-40">
      <div className="mx-auto max-w-site px-6 md:px-12">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-bronze-dark">What We Build</p>
          <h2 className="display mt-6 text-4xl md:text-6xl text-ink">
            One builder, from foundation to final finish.
          </h2>
        </Reveal>

        <div className="mt-20 grid border-t border-ink/15 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 3) * 100}
              className="border-b border-ink/15 py-10 lg:px-8 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:not(:nth-child(3n))]:border-r md:[&:nth-child(odd)]:pr-8 lg:[&:nth-child(odd)]:pr-8"
            >
              <p className="eyebrow text-taupe">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 font-serif text-[1.75rem] text-ink">{s.title}</h3>
              <p className="mt-4 text-[0.95rem] font-light leading-relaxed text-ink/70">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
