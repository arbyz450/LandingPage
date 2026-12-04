/**
 * <Media>: every picture slot on the site. Server-safe (no hooks); works inside
 * client components too. It resolves the slot once, first match wins:
 *   FILM    video file + alt + poster (the src photo, or /media/{key}.poster.jpg)
 *   PHOTO   src file + alt
 *   DRAWING an architectural drawing (public/blueprints/{drawing}.svg)
 * Files count only if scripts/scan-images.mjs listed them, so a missing file
 * never produces a URL. An empty alt keeps the slot on its drawing.
 *
 *   <div className="relative aspect-[4/5]">
 *     <Media src={about.image} video={about.video} alt={about.imageAlt} drawing="section"
 *            sizes="(min-width: 1024px) 26vw, 100vw" tag className="absolute inset-0" />
 *   </div>
 *
 * Props
 *   src, video, alt, drawing   the slot (paths as in content/site.ts)
 *   focal    object-position / drawing position, default "50% 50%"
 *   zoom     drawing scale, default 1
 *   sizes    next/image sizes, default "100vw"   priority: hero only (eager poster, fetchPriority high)
 *   aspect   "portrait" prefers /media/{key}.portrait.mp4 on every viewport (it is used <= 767px anyway)
 *   film     "still" shows the poster/photo instead of a film (small insets)
 *   toggle   pause/play button: "br" (default, bottom-right inside the box), "none", or "external":
 *            rendered into the nearest [data-film-toggle-slot] inside the same section/article/
 *            [data-film-scope] (hero: an empty <span data-film-toggle-slot /> in the strip row);
 *            falls back to "br" if there is no slot. A film inside a link (<a href>) stays on its
 *            poster, since no button may live inside a link.
 *   tag      show "(Representative image)" on stock media / "(Illustrative drawing)" on a drawing,
 *            top-right inside the box; nothing on the firm's own pictures. For a caption outside
 *            the box use mediaTag({ src, video, alt }) instead (returns the label or null).
 *   ambient  drawing drift + light sweep (default true)
 *   className  sizes/positions the box. Pass "absolute inset-0" (or any absolute/fixed/sticky
 *            class) to fill a positioned parent; otherwise the box is `relative` and needs a size.
 *
 * Films: muted inline loops, no controls. Poster first (no video src in the server HTML); the
 * film loads and plays when >= 50% on screen and pauses below 20%, after window load (the hero,
 * with priority, starts on its own after load + idle and >= 1200ms after first paint). At most 3
 * play at once (1 below 768px). Reduced motion, Save-Data or 2G: poster + "Play" toggle only.
 * Boxes narrower than 280px keep the poster. Tab hidden pauses all. The toggle is added on the
 * client once the film can run, so the server HTML holds only the poster and an empty <video>.
 * Covered scenes: set data-covered="true" on any ancestor (e.g. the sticky hero, an E plate) when
 * another scene covers it, and remove it (or "false") on enter-back; films inside pause/resume.
 *
 * Hero: <Media ... priority toggle="external" className="absolute inset-0" /> plus a
 * <span data-film-toggle-slot /> in the strip row; leave `tag` off (the header covers the top-right)
 * and print mediaTag(...) in the strip row instead. components/Photo.tsx is the old API: it tags
 * stock media automatically (drawings untagged) — prefer Media with an explicit `tag`.
 */
import Image from "next/image";
import { resolveMedia, tagFor, type DrawingName } from "@/lib/media";
import Drawing from "./Drawing";
import Film from "./Film";
import { Tag, boxClass } from "./parts";

export { mediaTag, resolveMedia, hasMedia, hasPhoto, hasFilm, imageSize, REPRESENTATIVE, ILLUSTRATIVE } from "@/lib/media";
export type { MediaSlot, ResolvedMedia, DrawingName } from "@/lib/media";

export type MediaProps = {
  src?: string;
  video?: string;
  /** Literal description; '' keeps the slot on its drawing. */
  alt: string;
  drawing?: DrawingName;
  focal?: string;
  zoom?: number;
  sizes?: string;
  priority?: boolean;
  aspect?: "landscape" | "portrait";
  film?: "auto" | "still";
  toggle?: "br" | "external" | "none";
  tag?: boolean;
  ambient?: boolean;
  className?: string;
};

export default function Media({
  src, video, alt, drawing = "elevation",
  focal = "50% 50%", zoom = 1, sizes = "100vw", priority = false,
  aspect = "landscape", film = "auto", toggle = "br", tag = false, ambient = true, className = "",
}: MediaProps) {
  const media = resolveMedia({ src, video, alt, drawing }, { film });
  const label = tag ? tagFor(media) : null;

  if (media.kind === "film") {
    return (
      <Film
        video={media.video}
        portrait={media.portrait}
        poster={media.poster}
        portraitPoster={media.portraitPoster}
        alt={media.alt}
        focal={focal}
        sizes={sizes}
        priority={priority}
        aspect={aspect}
        toggle={toggle}
        tag={label}
        className={className}
      />
    );
  }

  if (media.kind === "photo") {
    return (
      <div className={boxClass(className)} data-media="photo">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: focal }}
        />
        {label && <Tag label={label} onMedia />}
      </div>
    );
  }

  // Decorative placeholder: hidden from assistive technology, tag included.
  return (
    <div aria-hidden="true" className={boxClass(className)} data-media="drawing">
      <Drawing drawing={media.drawing} focal={focal} zoom={zoom} ambient={ambient} />
      {label && <Tag label={label} onMedia={false} />}
    </div>
  );
}
