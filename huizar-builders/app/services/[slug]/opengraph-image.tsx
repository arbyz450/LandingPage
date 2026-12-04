import { renderOg, ogSize } from "@/lib/ogImage";
import { services, site } from "@/content/site";

export const alt = `${site.name} service`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const s = services.find((x) => x.slug === params.slug);
  return renderOg(s?.kicker ?? "What we build", s?.name ?? site.name);
}
