import { renderOg, ogSize } from "@/lib/ogImage";
import { services, site } from "@/content/site";

// Each service page names its card with an alt of its own (the service's
// name, in its generateMetadata); this is the file's fallback.
export const alt = `${site.name}: office construction services`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const s = services.find((x) => x.slug === params.slug);
  return renderOg(s?.kicker ?? "What we build", s?.name ?? site.name);
}
