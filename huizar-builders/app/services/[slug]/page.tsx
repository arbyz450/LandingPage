import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar, { Arrow } from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import Commitments from "@/components/Commitments";
import Faq from "@/components/Faq";
import Inquiry from "@/components/Inquiry";
import Media, { ILLUSTRATIVE, REPRESENTATIVE, mediaTag, resolveMedia } from "@/components/media/Media";
import { Tag } from "@/components/media/parts";
import JsonLd from "@/components/JsonLd";
import RevealScope from "@/components/motion/RevealScope";
import Lines, { titleLines } from "@/components/motion/Lines";
import JumpLink from "./JumpLink";
import { services, site } from "@/content/site";
import { serviceJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return {};
  // The card is this segment's opengraph-image file, named here so its alt
  // can name the service.
  return pageMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    image: { url: `/services/${s.slug}/opengraph-image`, alt: `${site.name}: ${s.name}` },
  });
}

/**
 * A stretched link (as on the services index): the service name is the link,
 * so its accessible name is its visible text, and its ::after covers the whole
 * card, picture included; the card's focus ring is drawn on that layer. No
 * ancestor between the link and the card may take a transform, so the
 * caption's fades sit on its lines, inside the link for the name.
 */
const STRETCHED =
  "block after:absolute after:inset-0 after:z-[3] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[3px] focus-visible:after:[outline-color:var(--focus-ring)]";

/**
 * Where each service's picture is centred in the wide hero plate (and in the
 * narrow phone crop). Unlisted services use the centre.
 */
const heroFocal: Record<string, string> = {
  "office-buildings": "50% 55%",
  "corporate-headquarters": "50% 35%", // a 9:16 film in a wide plate: keep the crown of the tower
  "office-interiors": "50% 45%",
  "office-renovation": "65% 45%",
  preconstruction: "30% 50%",
};

export default function ServicePage({ params }: Props) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const [lead, ...rest] = s.body;

  // The overview figure shows the service's detail picture, so the page does
  // not repeat the hero's footage a screen later; without one, the service's
  // drawing stands in, captioned as such.
  const figure = { src: s.detailImage, alt: s.detailImageAlt ?? "", drawing: s.drawing };
  const figureTag = mediaTag(figure, { film: "still" });
  const figcaption =
    figureTag === ILLUSTRATIVE ? `(Illustrative drawing · ${s.caption})`
    : figureTag === REPRESENTATIVE ? REPRESENTATIVE
    : s.photoCaption || null;

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <Navbar />
      <div data-curtain className="relative z-10 bg-white shadow-curtain">
        <main id="content" tabIndex={-1} className="outline-none">
          <div className="relative">
            <ServiceHero
              kicker={s.kicker}
              title={s.h1}
              crumbs={[{ name: "Services", href: "/services" }, { name: s.name }]}
              media={{ src: s.image, video: s.video, alt: s.imageAlt, focal: heroFocal[s.slug] }}
            />

            {/* Overview: slides up over the hero. */}
            <RevealScope as="section" data-header="light" aria-labelledby="svc-intro" className="section-y relative z-10 bg-white">
              <div className="container-site grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                  <p data-fade className="label text-ink-3">(Overview)</p>
                  <h2 id="svc-intro" data-lines className="title mt-8 text-display-lg text-navy-900">
                    <Lines lines={titleLines(s.name)} />
                  </h2>
                  <span data-rule data-delay="0.3" aria-hidden="true" className="hair-left" />
                  <p data-fade className="spec text-ink-3">{s.kicker} · {site.serviceArea}</p>
                  <p data-fade className="lead mt-8">{s.summary}</p>
                  <p data-fade className="body mt-5">{lead}</p>
                  <JumpLink href="#scope" className="mt-9">What the work includes</JumpLink>
                </div>

                <figure className="lg:col-span-6 lg:col-start-7">
                  {/* Frameless: no radius or shadow. */}
                  <div data-strip className="relative aspect-[4/5] overflow-hidden bg-navy-900 lg:aspect-[5/6]">
                    <div data-img className="absolute inset-0 will-change-transform">
                      <Media
                        {...figure}
                        film="still"
                        sizes="(min-width: 1024px) 48vw, 100vw"
                        className="absolute inset-0"
                      />
                    </div>
                  </div>
                  {figcaption && <figcaption className="caps mt-4 leading-[1.4] text-ink-3">{figcaption}</figcaption>}
                </figure>
              </div>
            </RevealScope>
          </div>

          {/* Approach and scope, on a plate. */}
          <RevealScope as="section" id="scope" data-header="dark" aria-labelledby="svc-scope" className="plate bg-plate">
            <div className="container-site relative grid gap-y-16 py-20 md:py-28 lg:grid-cols-12 lg:gap-x-10 lg:py-32">
              <div className="lg:col-span-5">
                <p data-fade className="label text-azure-light">(Our approach)</p>
                <div className="mt-8 space-y-5">
                  {rest.map((p, i) => (
                    <p key={i} data-fade className="body text-white/80">{p}</p>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <h2 id="svc-scope" data-lines className="title text-display-md text-white">
                  <Lines lines={["What the work", "*includes*"]} />
                </h2>
                <span data-rule data-delay="0.3" aria-hidden="true" className="hair-left" />
                <ol>
                  {s.scope.map((item, i) => (
                    <li key={item} data-fade data-delay={(i * 0.05).toFixed(2)} className="relative flex gap-6 py-4 text-base leading-[1.6] text-white/85">
                      <span data-rule data-delay={(i * 0.05).toFixed(2)} aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-white/15" />
                      <span className="label w-8 shrink-0 pt-[0.3em] text-azure-light">({i + 1})</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </RevealScope>

          <Commitments />

          <Faq items={s.faqs} title={["Questions about", `*${s.name.toLowerCase()}*`]} />

          {/* Related services: internal links between service pages. */}
          <RevealScope as="section" data-header="light" aria-labelledby="svc-related" className="bg-white pb-20 md:pb-28">
            <div className="container-site">
              <h2 id="svc-related" data-fade className="label text-ink-3">(Related services)</h2>
              <span data-rule data-delay="0.2" aria-hidden="true" className="hair-left" />
              <ul className="grid gap-y-14 md:grid-cols-3 md:gap-x-6">
                {related.map((r, i) => {
                  // A link holds no pause button, so its picture is a still.
                  const slot = { src: r.image, video: r.video, alt: r.imageAlt, drawing: r.drawing };
                  const tag = mediaTag(slot, { film: "still" });
                  const onPicture = resolveMedia(slot, { film: "still" }).kind !== "drawing";
                  const delay = (i * 0.12).toFixed(2);
                  return (
                    <li key={r.slug} className="group relative">
                      <div data-strip data-delay={delay} className="relative aspect-[3/2] overflow-hidden bg-navy-900">
                        <Media
                          {...slot}
                          film="still"
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="absolute inset-0 transition-transform duration-700 ease-zoom group-hover:scale-105 group-has-[:focus-visible]:scale-105"
                        />
                        {/* Outside the zooming picture, so the tag holds still. */}
                        {tag && <Tag label={tag} onMedia={onPicture} />}
                      </div>
                      <div className="mt-5">
                        <p data-fade data-delay={delay} className="label leading-[1.4] text-ink-3">({r.kicker})</p>
                        <h3 className="title mt-4 text-display-sm text-navy-900 transition-colors duration-500 group-hover:text-cobalt group-has-[:focus-visible]:text-cobalt">
                          <Link href={`/services/${r.slug}`} className={STRETCHED}>
                            <span data-fade data-delay={delay} className="flex items-start justify-between gap-4">
                              {r.name}
                              <Arrow className="mt-[0.4em] transition-transform duration-500 ease-expo group-hover:translate-x-2 group-has-[:focus-visible]:translate-x-2" />
                            </span>
                          </Link>
                        </h3>
                        <p data-fade data-delay={delay} className="small mt-3 max-w-[30rem]">{r.summary}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealScope>

          <Inquiry defaultType={s.name} />
        </main>
        {/* Mist, where the inquiry's wash ends, so no white seam shows above the footer. */}
        <span data-curtain-end aria-hidden="true" className="block h-3 bg-mist" />
      </div>
      <Footer />
    </>
  );
}
