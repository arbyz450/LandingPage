import Photo from "./Photo";
import Reveal from "./Reveal";
import { residences } from "@/content/site";

export default function Residences() {
  return (
    <section id="residences" className="bg-ink py-28 md:py-40 text-bone">
      <div className="mx-auto max-w-site px-6 md:px-12">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-bronze-light">Selected Residences</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">Recent work</h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-bone/60">
            A selection of completed homes. Out of respect for our clients&apos; privacy, additional
            work is shown privately during consultation.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-12">
          {residences.map((r, i) => {
            // Alternating editorial layout: wide, narrow (offset), narrow, wide.
            const layout = [
              "md:col-span-7",
              "md:col-span-5 md:mt-40",
              "md:col-span-5",
              "md:col-span-7 md:mt-24",
            ][i % 4];
            const aspect = i % 4 === 0 || i % 4 === 3 ? "aspect-[4/3]" : "aspect-[4/5]";
            return (
              <Reveal key={r.name} className={layout} delay={(i % 2) * 150}>
                <article className="group">
                  <div className="overflow-hidden">
                    <Photo
                      src={r.image}
                      label={`${r.name}, ${r.location}`}
                      className={`${aspect} w-full transition-transform duration-[1500ms] ease-out group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-6 border-b border-bone/15 pb-5">
                    <h3 className="font-serif text-2xl md:text-3xl">{r.name}</h3>
                    <p className="eyebrow shrink-0 text-bronze-light">{r.location}</p>
                  </div>
                  <p className="mt-4 text-sm text-bone/55">{r.details}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
