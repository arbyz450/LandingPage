import Link from "next/link";
import Navbar, { Arrow } from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import Commitments from "@/components/Commitments";
import Inquiry from "@/components/Inquiry";
import Media, { mediaTag, resolveMedia } from "@/components/media/Media";
import { Tag } from "@/components/media/parts";
import JsonLd from "@/components/JsonLd";
import RevealScope from "@/components/motion/RevealScope";
import Lines from "@/components/motion/Lines";
import { expertiseIntro, services, servicesHub } from "@/content/site";
import { pageMetadata, servicesHubJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ title: servicesHub.metaTitle, description: servicesHub.metaDescription, path: "/services" });

const num = (i: number) => String(i + 1).padStart(2, "0");
/** An optional hub film (content/site.ts may add one later); shown once the file and alt exist. */
const hubVideo = (servicesHub as { video?: string }).video;

/**
 * The services index (Romanza's portfolio index): a centred title block, then
 * one card per service with a persistent caption, three across and then two
 * wider on large screens. Each card is a single link to its page.
 */
export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesHubJsonLd()} />
      <Navbar />
      <div data-curtain className="relative z-10 bg-white shadow-curtain">
        <main>
          <div className="relative">
            <ServiceHero
              kicker={servicesHub.kicker}
              title={servicesHub.title}
              crumbs={[{ name: "Services" }]}
              media={{ src: servicesHub.image, video: hubVideo, alt: servicesHub.imageAlt, focal: "50% 40%" }}
            />

            <RevealScope as="section" data-header="light" aria-labelledby="hub-list" className="section-y relative z-10 bg-white">
              <div className="container-site">
                <div className="mx-auto max-w-narrative text-center">
                  <h2 id="hub-list" data-lines className="title text-display-lg text-navy-900">
                    <Lines lines={expertiseIntro.lines} />
                  </h2>
                  <span data-rule data-delay="0.3" aria-hidden="true" className="hair" />
                  <p data-fade className="lead mx-auto max-w-[36rem] text-ink-2">{servicesHub.body}</p>
                </div>

                <ul className="mt-24 grid gap-y-16 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-12 lg:gap-y-20">
                  {services.map((s, i) => {
                    // Three across, then the last two wider (3:2) from 1024px.
                    const wide = i >= 3;
                    const col = wide ? i - 3 : i;
                    const delay = (col * 0.12).toFixed(2);
                    // A link holds no pause button, so its picture is a still.
                    const slot = { src: s.image, video: s.video, alt: s.imageAlt, drawing: s.drawing };
                    const tag = mediaTag(slot, { film: "still" });
                    const onPicture = resolveMedia(slot, { film: "still" }).kind !== "drawing";
                    return (
                      <li key={s.slug} className={wide ? "lg:col-span-6" : "lg:col-span-4"}>
                        <Link href={`/services/${s.slug}`} aria-labelledby={`hub-${s.slug}`} className="group block">
                          <div
                            data-strip
                            data-delay={delay}
                            className={`relative aspect-[4/5] overflow-hidden bg-navy-900 ${wide ? "lg:aspect-[3/2]" : ""}`}
                          >
                            <Media
                              {...slot}
                              film="still"
                              sizes={wide ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                              className="absolute inset-0 transition-transform duration-700 ease-zoom group-hover:scale-105 group-focus-visible:scale-105"
                            />
                            {/* Outside the zooming picture, so the tag holds still. */}
                            {tag && <Tag label={tag} onMedia={onPicture} />}
                          </div>
                          <div data-fade data-delay={delay} className="mt-6">
                            <p className="label leading-[1.4] text-ink-3">({num(i)}) {s.kicker}</p>
                            <h3
                              id={`hub-${s.slug}`}
                              className="title mt-4 flex items-start justify-between gap-6 text-display-sm text-navy-900 transition-colors duration-500 group-hover:text-cobalt group-focus-visible:text-cobalt"
                            >
                              {s.name}
                              <Arrow className="mt-[0.4em] transition-transform duration-500 ease-expo group-hover:translate-x-2 group-focus-visible:translate-x-2" />
                            </h3>
                            <p className="body mt-4">{s.summary}</p>
                            <p className="spec mt-4 text-ink-3">{s.scope.slice(0, 3).join(" · ")}</p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </RevealScope>
          </div>

          <Commitments />
          <Inquiry />
        </main>
        {/* Mist, where the inquiry's wash ends, so no white seam shows above the footer. */}
        <span data-curtain-end aria-hidden="true" className="block h-3 bg-mist" />
      </div>
      <Footer />
    </>
  );
}
