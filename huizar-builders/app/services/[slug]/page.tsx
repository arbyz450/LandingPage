import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import Numbers from "@/components/Numbers";
import Faq from "@/components/Faq";
import Inquiry from "@/components/Inquiry";
import Photo from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import RevealScope from "@/components/motion/RevealScope";
import { services, site } from "@/content/site";
import { serviceJsonLd } from "@/lib/seo";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return {};
  const path = `/services/${s.slug}`;
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: path, type: "website", siteName: site.name },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription },
  };
}

export default function ServicePage({ params }: Props) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const [lead, ...rest] = s.body;

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <Navbar />
      <div data-curtain className="relative z-10 bg-white shadow-[0_40px_80px_rgba(4,11,24,0.5)]">
        <main>
          <ServiceHero service={s} />

          {/* Intro band, continuing the hero's blue */}
          <RevealScope as="section" aria-labelledby="svc-intro" className="field-blue border-t border-white/10 text-white">
            <div className="bg-cobalt/40">
              <div className="container-site grid gap-10 py-20 md:py-24 lg:grid-cols-12 lg:gap-0">
                <h2 id="svc-intro" data-fade className="display text-display-md lg:col-span-4">{s.h1}</h2>
                <div aria-hidden="true" className="hidden lg:col-span-1 lg:flex lg:justify-center"><span className="block h-full w-px bg-white/45" /></div>
                <div className="space-y-6 text-[1.05rem] leading-[1.75] text-white/85 lg:col-span-7">
                  <p data-fade>{s.summary}</p>
                  <p data-fade>{lead}</p>
                </div>
              </div>
            </div>
          </RevealScope>

          {/* Approach and scope */}
          <RevealScope as="section" aria-labelledby="svc-scope" className="section-y overflow-hidden bg-white">
            <div className="container-site grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p data-fade className="kicker text-cobalt">Our approach</p>
                <div className="mt-6 space-y-5">
                  {rest.map((p, i) => <p key={i} data-fade className="body-copy">{p}</p>)}
                </div>
                <h2 id="svc-scope" data-fade className="kicker mt-14 text-navy-900">What the work includes</h2>
                <ol className="mt-6 border-t border-rule">
                  {s.scope.map((item, i) => (
                    <li key={item} data-fade className="flex gap-5 border-b border-rule py-4 text-[0.98rem] text-ink/85">
                      <span className="kicker-sm w-6 shrink-0 pt-[0.2em] text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
              <figure className="bleed-right lg:sticky lg:top-40 lg:col-span-7 lg:col-start-6">
                <div data-clip className="relative aspect-[4/3] overflow-hidden bg-navy-900 lg:aspect-[5/4]">
                  <div data-img className="absolute inset-0 will-change-transform">
                    <Photo src={s.image} drawing={s.drawing} alt={s.imageAlt} sizes="(min-width: 1024px) 58vw, 100vw" className="absolute inset-0" />
                  </div>
                </div>
                <figcaption className="fig mt-4 flex justify-between gap-6 pr-6 lg:pr-12">
                  <span>Fig. 01</span>
                  <span>{s.caption}</span>
                </figcaption>
              </figure>
            </div>
          </RevealScope>

          <Numbers />

          <Faq items={s.faqs} title={`Frequently asked questions about ${s.name.toLowerCase()}`} />

          {/* Related services: internal links between service pages */}
          <RevealScope as="section" aria-labelledby="svc-related" className="border-t border-rule bg-mist py-20 md:py-28">
            <div className="container-site">
              <h2 id="svc-related" data-fade className="kicker text-navy-900">Related services</h2>
              <ul className="mt-8 grid gap-x-10 md:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug} className="relative">
                    <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/20" />
                    <Link href={`/services/${r.slug}`} className="group block py-8">
                      <p className="fig">{r.kicker}</p>
                      <p className="display mt-3 flex items-center justify-between gap-4 text-display-sm text-navy-900 transition-colors group-hover:text-cobalt">
                        {r.name}
                        <span aria-hidden="true" className="text-cobalt transition-transform duration-500 ease-expo group-hover:translate-x-2">→</span>
                      </p>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{r.summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </RevealScope>

          <Inquiry defaultType={s.name} />
        </main>
        <span data-curtain-end aria-hidden="true" className="block h-px" />
      </div>
      <Footer />
    </>
  );
}
