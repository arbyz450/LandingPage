import type { Metadata } from "next";
import { site, services, servicesHub, faqs as homeFaqs, type Service } from "@/content/site";

/** The public address of the site. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

const orgId = `${siteUrl}/#organization`;
/** A named reference to the firm, so each page's schema stands on its own. */
const provider = { "@type": "GeneralContractor", "@id": orgId, name: site.name, url: siteUrl };

/** A social card: every one on the site is a 1200 x 630 PNG. */
export type OgImage = { url: string; alt: string };

/** The site's own card (app/opengraph-image.tsx). */
const siteOgImage: OgImage = { url: "/opengraph-image", alt: `${site.name}: ${site.tagline}` };

/**
 * Per-page metadata: its own canonical, Open Graph and Twitter card. Every page
 * sets all three, so Next's shallow merge never drops a field from the layout.
 *
 * `image`: the page's card. A page's openGraph object replaces the layout's,
 * file-based image included, so by default it names the site's card. A page
 * whose segment has an opengraph-image file passes either `false` (the file
 * supplies the card and its alt) or that file's URL with an alt of its own:
 * Next lets a page's openGraph.images override a segment's image file. The
 * Twitter card takes its image from Open Graph (Next copies it across while
 * twitter.images is unset).
 */
export function pageMetadata({
  title,
  description,
  path,
  absolute = true,
  image = siteOgImage,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  image?: OgImage | false;
}): Metadata {
  const images = image ? { images: [{ ...image, type: "image/png", width: 1200, height: 630 }] } : {};
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_US", url: path, title, description, ...images },
    twitter: { card: "summary_large_image", title, description },
  };
}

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
      knowsAbout: [
        "Class A office construction",
        "Corporate headquarters construction",
        "Executive floor and boardroom build-outs",
        "Office tenant improvements",
        "Office building renovation and repositioning",
        "Spec suites",
        "Office preconstruction",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Office building construction services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: `${siteUrl}/services/${s.slug}` },
        })),
      },
      ...(site.licenseNumber
        ? {
            hasCredential: {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "license",
              name: `California Contractor License #${site.licenseNumber}${site.licenseClass ? `, ${site.licenseClass}` : ""}`,
              recognizedBy: { "@type": "GovernmentOrganization", name: "Contractors State License Board", url: "https://www.cslb.ca.gov" },
            },
          }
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
      provider,
      areaServed,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
    faqJsonLd(s.faqs),
  ];
}


export function servicesHubJsonLd() {
  const url = `${siteUrl}/services`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: servicesHub.title,
      description: servicesHub.metaDescription,
      about: provider,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${siteUrl}/services/${s.slug}` })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: url },
      ],
    },
  ];
}

/** CSLB's public lookup for a license number, linked from the footer. */
export const licenseLookupUrl = (n: string) =>
  `https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=${encodeURIComponent(n)}`;
