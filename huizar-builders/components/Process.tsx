import Photo from "./Photo";
import Reveal from "./Reveal";
import { process } from "@/content/site";

export default function Process() {
  return (
    <section id="process" className="bg-bone py-28 md:py-40">
      <div className="mx-auto grid max-w-site gap-16 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow text-bronze-dark">The Process</p>
              <h2 className="display mt-6 text-4xl md:text-6xl text-ink">
                Clarity at every stage.
              </h2>
              <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-ink/70">
                Building an estate should be exciting, not exhausting. Our process is designed so
                you always know where the project stands, what comes next, and what it costs.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <Photo
                src="/images/craft.jpg"
                label="Detail of millwork and stone craftsmanship"
                className="mt-12 hidden aspect-[4/3] w-full lg:block"
              />
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 80}>
              <li className="grid grid-cols-[4rem_1fr] gap-6 border-t border-ink/15 py-10 md:grid-cols-[6rem_1fr]">
                <span className="display text-4xl text-bronze md:text-5xl">{p.step}</span>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-ink">{p.title}</h3>
                  <p className="mt-3 font-light leading-relaxed text-ink/70">{p.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
