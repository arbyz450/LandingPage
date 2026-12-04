import { renderOg, ogSize } from "@/lib/ogImage";
import { hero, site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg(hero.kicker, `${hero.titleLine1} ${hero.titleLine2}`);
}
