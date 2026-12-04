import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import Commitments from "@/components/Commitments";
import Inquiry from "@/components/Inquiry";
import Photo from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import RevealScope from "@/components/motion/RevealScope";
import Lines from "@/components/motion/Lines";
import { expertiseIntro, services, servicesHub } from "@/content/site";
import { pageMetadata, servicesHubJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ title: servicesHub.metaTitle, description: servicesHub.metaDescription, path: "/services" });

/** The services index: one quiet row per service, each linking to its page. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesHubJsonLd()} />
      <Navbar />
      <div data-curtain className="relative z-10 bg-white shadow-[0_40px_80px_rgba(4,11,24,0.45)]">
        <main>
          <div className="relative">
            <ServiceHero kicker={servicesHub.kicker} title={servicesHub.title} crumbs={[{ name: "Services" }]} />

            <RevealScope as="section" data-header="light" aria-labelledby="hub-list" className="section-y relative z-10 bg-white">
              <div className="container-site">
                <div className="grid gap-10 lg:grid-cols-12">
                  <h2 id="hub-list" data-lines className="title text-display-lg text-navy-900 lg:col-span-7">
                    <Lines lines={expertiseIntro.lines} />
                  </h2>
                  <p data-fade className="body-copy max-w-md self-end lg:col-span-4 lg:col-start-9">{servicesHub.body}</p>
                </div>

                <ol className="mt-20 md:mt-28">
                  {services.map((s, i) => (
                    <li key={s.slug} className="relative">
                      <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
                      <Link href={`/services/${s.slug}`} className="group grid items-center gap-8 py-10 md:grid-cols-12 md:gap-10 md:py-12">
                        <div className="md:col-span-4 lg:col-span-3">
                          <div data-strip className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-900">
                            <Photo src={s.image} video={s.video} drawing={s.drawing} alt={s.imageAlt} sizes="(min-width: 768px) 25vw, 100vw"
                              className="absolute inset-0 transition-transform duration-[1.4s] ease-expo group-hover:scale-105" />
                          </div>
                        </div>
                        <div className="md:col-span-8 lg:col-span-8 lg:col-start-5">
                          <p className="label text-navy-900/60">({String(i + 1).padStart(2, "0")}) {s.kicker}</p>
                          <h3 className="title mt-4 flex items-center justify-between gap-6 text-display-md text-navy-900 transition-colors group-hover:text-cobalt">
                            {s.name}
                            <span aria-hidden="true" className="font-sans text-xl transition-transform duration-500 ease-expo group-hover:translate-x-2">→</span>
                          </h3>
                          <p className="body-copy mt-4 max-w-2xl">{s.summary}</p>
                          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                            {s.scope.slice(0, 3).map((item) => (
                              <li key={item} className="tiny text-navy-900/60">{item}</li>
                            ))}
                          </ul>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </RevealScope>
          </div>

          <Commitments />
          <Inquiry />
        </main>
        <span data-curtain-end aria-hidden="true" className="block h-3 bg-white" />
      </div>
      <Footer />
    </>
  );
}
