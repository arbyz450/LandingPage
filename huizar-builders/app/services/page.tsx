import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import Numbers from "@/components/Numbers";
import Inquiry from "@/components/Inquiry";
import Photo from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import RevealScope from "@/components/motion/RevealScope";
import { services, servicesHub } from "@/content/site";
import { pageMetadata, servicesHubJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ title: servicesHub.metaTitle, description: servicesHub.metaDescription, path: "/services" });

/** The services index: one editorial row per service, each linking to its page. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesHubJsonLd()} />
      <Navbar />
      <div data-curtain className="relative z-10 bg-white shadow-[0_40px_80px_rgba(4,11,24,0.5)]">
        <main>
          <ServiceHero kicker={servicesHub.kicker} title={servicesHub.title} crumbs={[{ name: "Services" }]} />

          <RevealScope as="section" aria-labelledby="hub-list" className="section-y bg-white">
            <div className="container-site">
              <div className="grid gap-8 lg:grid-cols-12">
                <h2 id="hub-list" data-fade className="kicker text-cobalt lg:col-span-4">Five disciplines, one standard</h2>
                <p data-fade className="body-copy lg:col-span-7 lg:col-start-6">{servicesHub.body}</p>
              </div>

              <ol className="mt-16 md:mt-20">
                {services.map((s, i) => (
                  <li key={s.slug} className="relative">
                    <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-rule" />
                    <Link href={`/services/${s.slug}`} className="group grid items-center gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-14">
                      <div className="md:col-span-4 lg:col-span-3">
                        <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                          <Photo src={s.image} drawing={s.drawing} alt={s.imageAlt} sizes="(min-width: 768px) 25vw, 100vw"
                            className="absolute inset-0 transition-transform duration-[1.4s] ease-expo group-hover:scale-105" />
                        </div>
                      </div>
                      <div className="md:col-span-8 lg:col-span-8 lg:col-start-5">
                        <p data-fade className="fig">{String(i + 1).padStart(2, "0")} <span className="mx-2">/</span> {s.kicker}</p>
                        <h3 data-fade className="display mt-3 flex items-center justify-between gap-6 text-display-md text-navy-900 transition-colors group-hover:text-cobalt">
                          {s.name}
                          <span aria-hidden="true" className="text-cobalt transition-transform duration-500 ease-expo group-hover:translate-x-2">→</span>
                        </h3>
                        <p data-fade className="body-copy mt-4 max-w-2xl">{s.summary}</p>
                        <ul data-fade className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                          {s.scope.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-center gap-3 text-[0.92rem] text-ink/75">
                              <span aria-hidden="true" className="h-px w-4 bg-cobalt" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </RevealScope>

          <Numbers />
          <Inquiry />
        </main>
        <span data-curtain-end aria-hidden="true" className="block h-px" />
      </div>
      <Footer />
    </>
  );
}
