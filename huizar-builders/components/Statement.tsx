import Photo from "./Photo";
import Reveal from "./Reveal";
import { recognition, testimonials } from "@/content/site";

/**
 * A full-bleed image band carrying the principal's note.
 * Testimonials and press appear here only once real ones are added in content/site.ts.
 */
export default function Statement() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-bone">
        <Photo src="/images/interior.jpg" label="Interior of a completed residence" className="absolute inset-0" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative mx-auto max-w-4xl px-6 py-32 text-center md:py-48">
          <Reveal>
            <p className="eyebrow text-bronze-light">A Note from the Principal</p>
            <blockquote className="display mt-10 text-3xl md:text-5xl md:leading-[1.15]">
              &ldquo;Our name is on every home we build. We build each one as if our family were
              going to live in it.&rdquo;
            </blockquote>
            <p className="eyebrow mt-10 text-bone/60">Huizar Builders</p>
          </Reveal>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-bone py-28 md:py-36">
          <div className="mx-auto grid max-w-site gap-16 px-6 md:grid-cols-2 md:px-12">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 120}>
                <figure>
                  <blockquote className="font-serif text-2xl md:text-3xl leading-snug text-ink">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8">
                    <span className="eyebrow text-ink">{t.author}</span>
                    <span className="eyebrow ml-4 text-taupe">{t.context}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {recognition.length > 0 && (
        <section className="border-y border-ink/10 bg-bone py-12">
          <div className="mx-auto flex max-w-site flex-wrap items-center justify-center gap-x-14 gap-y-4 px-6 md:px-12">
            <span className="eyebrow text-taupe">As featured in</span>
            {recognition.map((r) => (
              <span key={r} className="font-serif text-xl text-ink/70">{r}</span>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
