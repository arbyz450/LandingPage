import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Lines from "@/components/motion/Lines";
import { credits, type Credit } from "@/content/credits";
import { site } from "@/content/site";
import { REPRESENTATIVE, hasFile } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

// A page for attribution, not for search: kept out of the index (and out of
// the sitemap), while its links are still followed.
export const metadata: Metadata = {
  ...pageMetadata({
    title: `Image Credits | ${site.name}`,
    description: `Authors, sources and licences of the representative stock photographs and films used as placeholders on the ${site.name} website.`,
    path: "/credits",
  }),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

/** Only files the site actually serves (a credit left behind after a replacement is not listed). */
const inUse = credits.filter((c) => hasFile(c.path));

const groups: { id: string; title: string; note: string; items: Credit[] }[] = [
  {
    id: "credits-films",
    title: "Films",
    note: "Mixkit films may be used without attribution; they are credited here for transparency. Each still is the film's first frame.",
    items: inUse.filter((c) => c.kind === "film"),
  },
  {
    id: "credits-photographs",
    title: "Photographs",
    note: "Shared under Creative Commons licences. The resized copies used on this site are shared under the same licence as the originals.",
    items: inUse.filter((c) => c.kind === "photo"),
  },
];

/** One row of the credit: a caps term beside its value, on a hairline. */
function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-rule py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-8">
      <dt className="caps leading-[1.4] text-ink-3">{term}</dt>
      <dd className="small break-words text-ink-2">{children}</dd>
    </div>
  );
}

function Entry({ c }: { c: Credit }) {
  // A film is shown by its still; a missing file keeps an empty navy frame.
  const thumb = c.poster ?? c.path;
  return (
    <li className="grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:gap-x-10 md:py-12">
      <figure className="md:col-span-4 lg:col-span-3">
        {/* Frameless, like every picture on the site. */}
        <div className="relative aspect-[3/2] w-full max-w-[20rem] overflow-hidden bg-navy-900 md:max-w-none">
          {hasFile(thumb) && (
            <Image src={thumb} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 768px) 30vw, 20rem" className="object-cover" />
          )}
        </div>
        <figcaption className="caps mt-3 leading-[1.4] text-ink-3">{REPRESENTATIVE}</figcaption>
      </figure>
      <div className="md:col-span-8 lg:col-span-8 lg:col-start-5">
        <h3 className="display break-words text-display-sm text-navy-900">{c.title}</h3>
        <dl className="mt-6">
          <Fact term="Author">{c.author}</Fact>
          <Fact term="Source">
            <a href={c.sourceUrl} className="link-caps">{c.source}</a>
          </Fact>
          <Fact term="Licence">
            <a href={c.licenseUrl} className="link-caps">{c.license}</a>
          </Fact>
          <Fact term="Changes">{c.changes}</Fact>
        </dl>
      </div>
    </li>
  );
}

/**
 * Image credits: what the placeholder photographs and films are, and where
 * each comes from. Quiet and static: a white page, a title block, two lists.
 */
export default function CreditsPage() {
  return (
    <>
      {/* The page opens on white: the bar starts light, even before scripts run. */}
      <Navbar initialTone="light" />
      <div data-curtain className="relative z-10 bg-white shadow-curtain">
        <main id="content" tabIndex={-1} className="outline-none">
          {/* The title block plays the hero's first-paint sequence (CSS). */}
          <section data-header="light" aria-labelledby="credits-title" className="hero-intro relative bg-white pb-16 pt-36 md:pb-20 md:pt-44 lg:pt-52">
            <div className="container-site">
              <p data-hero-fade style={{ ["--i" as string]: 0 }} className="label text-ink-3">(Credits)</p>
              <h1 id="credits-title" className="title mt-8 text-display-xl text-navy-900">
                <Lines lines={["Image", "*credits*"]} />
              </h1>
              <span data-hero-fade style={{ ["--i" as string]: 2 }} aria-hidden="true" className="hair-left" />
              <p data-hero-fade style={{ ["--i" as string]: 3 }} className="lead max-w-[40rem]">
                The photographs and films on this site are representative stock images, used as placeholders; they do not
                show Huizar Builders projects. Each is listed below with its author, source and licence, and the changes
                made for this site.
              </p>
            </div>
          </section>

          <div data-header="light" className="container-site pb-24 md:pb-32">
            {groups.map((g) =>
              g.items.length === 0 ? null : (
                <section key={g.id} aria-labelledby={g.id} className="pt-12 md:pt-16">
                  <h2 id={g.id} className="title text-display-md text-navy-900">{g.title}</h2>
                  <span aria-hidden="true" className="hair-left mb-6" />
                  <p className="small max-w-[40rem]">{g.note}</p>
                  <ol className="mt-10 md:mt-12">
                    {g.items.map((c) => <Entry key={c.path} c={c} />)}
                  </ol>
                </section>
              ),
            )}
          </div>
        </main>
        <span data-curtain-end aria-hidden="true" className="block h-3 bg-white" />
      </div>
      <Footer />
    </>
  );
}
