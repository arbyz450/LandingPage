import { site, services, faqs as homeFaqs, type Service } from "@/content/site";

/** The public address of the site. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

const orgId = `${siteUrl}/#organization`;

/** Only the facts that are actually filled in are published. */
function contactFacts() {
  const facts: Record<string, unknown> = {};
  if (site.phone) facts.telephone = site.phone;
  if (site.email) facts.email = site.email;
  if (site.address) facts.address = { "@type": "PostalAddress", streetAddress: site.address, addressRegion: "CA", addressCountry: "US" };
  const sameAs = [site.linkedin, site.instagram].filter(Boolean);
  if (sameAs.length) facts.sameAs = sameAs;
  return facts;
}

const areaServed = site.areas.map((name) => ({ "@type": "AdministrativeArea", name }));

export function organizationJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "GeneralContractor",
      "@id": orgId,
      name: site.name,
      url: siteUrl,
      description: site.seo.description,
      slogan: site.tagline,
      image: `${siteUrl}/opengraph-image`,
      logo: `${siteUrl}/icon.svg`,
      areaServed,
      knowsAbout: services.map((s) => s.name),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Office building construction services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: `${siteUrl}/services/${s.slug}` },
        })),
      },
      ...(site.licenseNumber
        ? { hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "license", name: `California Contractor License #${site.licenseNumber}` } }
        : {}),
      ...contactFacts(),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      publisher: { "@id": orgId },
      inLanguage: "en-US",
    },
    faqJsonLd(homeFaqs),
  ];
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceJsonLd(s: Service) {
  const url = `${siteUrl}/services/${s.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.metaDescription,
      url,
      provider: { "@id": orgId },
      areaServed,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "What we build", item: `${siteUrl}/#expertise` },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
    faqJsonLd(s.faqs),
  ];
}

