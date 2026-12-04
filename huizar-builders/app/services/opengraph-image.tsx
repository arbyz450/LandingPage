import { renderOg, ogSize } from "@/lib/ogImage";
import { servicesHub, site } from "@/content/site";

export const alt = `${site.name}: ${servicesHub.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg(servicesHub.kicker, servicesHub.title);
}
