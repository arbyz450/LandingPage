import Reveal from "./Reveal";
import { commitments, stats } from "@/content/site";

export default function Philosophy() {
  return (
    <section id="studio" className="bg-bone py-28 md:py-40">
      <div className="mx-auto max-w-site px-6 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow text-bronze-dark">The Studio</p>
            <div className="hairline mt-6" />
          </Reveal>
          <Reveal className="md:col-span-8" delay={150}>
            <p className="display text-3xl md:text-[2.75rem] md:leading-[1.2] text-ink">
              A home of this calibre is built once. We take on a limited number of projects each year
              so that a principal of the firm is present on every one, accountable for the work from
              the first site walk to the final key.
            </p>
            <p className="mt-10 max-w-2xl text-lg font-light leading-relaxed text-ink/70">
              We work alongside the architects and designers you choose, or assemble a team for you.
              Budgets are open-book, schedules are written down, and progress is reported weekly. The
              quality that matters most, in the structure, waterproofing and systems, is held to the
              same standard as the finishes you see.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-px bg-ink/10 border-y border-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.length > 0
            ? stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 100} className="bg-bone py-10 sm:px-8">
                  <p className="display text-5xl text-ink">{s.value}</p>
                  <p className="eyebrow mt-4 text-taupe">{s.label}</p>
                </Reveal>
              ))
            : commitments.map((c, i) => (
                <Reveal key={c.title} delay={i * 100} className="bg-bone py-10 sm:px-8">
                  <p className="font-serif text-2xl text-ink">{c.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60">{c.body}</p>
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}
