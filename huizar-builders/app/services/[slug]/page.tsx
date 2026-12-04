import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import Commitments from "@/components/Commitments";
import Faq from "@/components/Faq";
import Inquiry from "@/components/Inquiry";
import Photo, { hasMedia } from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import RevealScope from "@/components/motion/RevealScope";
import Lines, { titleLines } from "@/components/motion/Lines";
import { services } from "@/content/site";
import { serviceJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default function ServicePage({ params }: Props) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const [lead, ...rest] = s.body;
  const media = hasMedia(s.image, s.imageAlt, s.video);

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <Navbar />
      <div data-curtain className="relative z-10 bg-white shadow-[0_40px_80px_rgba(4,11,24,0.45)]">
        <main>
          <div className="relative">
            <ServiceHero kicker={s.kicker} title={s.h1} crumbs={[{ name: "Services", href: "/services" }, { name: s.name }]} />

            {/* Overview: slides up over the hero. */}
            <RevealScope as="section" data-header="light" aria-labelledby="svc-intro" className="section-y relative z-10 bg-white">
              <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                  <p data-fade className="label text-navy-900/60">(Overview)</p>
                  <h2 id="svc-intro" data-lines className="title mt-8 text-display-lg text-navy-900">
                    <Lines lines={titleLines(s.name)} />
                  </h2>
                  <div className="mt-10 max-w-md space-y-5">
                    <p data-fade className="body-copy">{s.summary}</p>
                    <p data-fade className="body-copy">{lead}</p>
                  </div>
                </div>
                <figure className="lg:col-span-6 lg:col-start-7">
                  <div data-strip className="relative aspect-[4/5] overflow-hidden rounded-xl bg-navy-900 lg:aspect-[5/6]">
                    <div data-img className="absolute inset-0 will-change-transform">
                      <Photo src={s.image} video={s.video} drawing={s.drawing} alt={s.imageAlt} sizes="(min-width: 1024px) 48vw, 100vw" className="absolute inset-0" />
                    </div>
                  </div>
                  <figcaption className="tiny mt-4 text-navy-900/60">
                    {media ? s.photoCaption : `(Illustrative drawing · ${s.caption})`}
                  </figcaption>
                </figure>
              </div>
            </RevealScope>
          </div>

          {/* Approach and scope, on a plate. */}
          <RevealScope as="section" data-header="dark" aria-labelledby="svc-scope" className="plate">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_100%_0%,#173a74_0%,rgba(7,22,48,0)_70%)]" />
            <div className="container-site relative grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-x-10 lg:py-32">
              <div className="lg:col-span-5">
                <p data-fade className="label text-azure-light">(Our approach)</p>
                <div className="mt-8 space-y-5">
                  {rest.map((p, i) => <p key={i} data-fade className="text-[0.98rem] leading-[1.75] text-white/75">{p}</p>)}
                </div>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <h2 id="svc-scope" data-lines className="title text-display-md">
                  <Lines lines={["What the work", "*includes*"]} />
                </h2>
                <ol className="mt-10">
                  {s.scope.map((item, i) => (
                    <li key={item} data-fade className="relative flex gap-6 py-4 text-[0.98rem] text-white/85">
                      <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-white/15" />
                      <span className="label w-8 shrink-0 pt-[0.25em] text-azure-light">({i + 1})</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </RevealScope>

          <Commitments />

          <Faq items={s.faqs} title={["Questions about", `*${s.name.toLowerCase()}*`]} />

          {/* Related services: internal links between service pages */}
          <RevealScope as="section" data-header="light" aria-labelledby="svc-related" className="bg-white pb-20 md:pb-28">
            <div className="container-site">
              <h2 id="svc-related" data-fade className="label text-navy-900/60">(Related services)</h2>
              <ul className="mt-8 grid gap-x-10 md:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug} className="relative">
                    <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-navy-900/15" />
                    <Link href={`/services/${r.slug}`} className="group block py-8">
                      <p className="label text-navy-900/60">({r.kicker})</p>
                      <p className="title mt-4 flex items-center justify-between gap-4 text-display-sm text-navy-900 transition-colors group-hover:text-cobalt">
                        {r.name}
                        <span aria-hidden="true" className="font-sans transition-transform duration-500 ease-expo group-hover:translate-x-2">→</span>
                      </p>
                      <p className="mt-3 text-[0.92rem] leading-relaxed text-navy-900/70">{r.summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </RevealScope>

          <Inquiry defaultType={s.name} />
        </main>
        <span data-curtain-end aria-hidden="true" className="block h-3 bg-white" />
      </div>
      <Footer />
    </>
  );
}
