/**
 * Media resolution, shared by server and client code (no Node APIs, no hooks).
 *
 * A media slot is { src, video, alt, drawing }. It resolves, first match wins, to:
 *   1. FILM    the video file exists, alt is written, and a poster exists
 *              (the slot's photo, or /media/{key}.poster.jpg).
 *   2. PHOTO   the photo file exists and alt is written.
 *   3. DRAWING the architectural line drawing (public/blueprints/*.svg).
 * "Exists" means listed in content/images.generated.json, which
 * scripts/scan-images.mjs writes before every dev and build run, so no URL for
 * a missing file is ever rendered.
 */
import manifestJson from "@/content/images.generated.json";
import { isStock } from "@/content/credits";

export type DrawingName = "elevation" | "plan" | "section";

export type MediaSlot = {
  /** Still photograph, e.g. "/images/hero.jpg". For a film it is also the poster. */
  src?: string;
  /** Silent loop, e.g. "/media/hero.mp4". */
  video?: string;
  /** Literal description. Empty keeps the slot on its drawing. */
  alt?: string;
  drawing?: DrawingName;
};

export type ResolveOptions = {
  /** "still" never resolves to a film: the poster or photo shows instead. */
  film?: "auto" | "still";
};

type Size = { w?: number; h?: number };

export type FilmMedia = {
  kind: "film";
  video: string;
  /** Optional 9:16 cut, /media/{key}.portrait.mp4. */
  portrait?: string;
  /** First frame of the film: the slot's photo or /media/{key}.poster.jpg. */
  poster: string;
  /** Optional first frame of the portrait cut, /media/{key}.portrait.poster.jpg. */
  portraitPoster?: string;
  alt: string;
  w?: number;
  h?: number;
  /** A placeholder from a stock library, not the firm's own work. */
  stock: boolean;
};
export type PhotoMedia = { kind: "photo"; src: string; alt: string; w?: number; h?: number; stock: boolean };
export type DrawingMedia = { kind: "drawing"; drawing: DrawingName };
export type ResolvedMedia = FilmMedia | PhotoMedia | DrawingMedia;

/** The tags shown on (or beside) a picture, so nothing is mistaken for the firm's own work. */
export const REPRESENTATIVE = "(Representative image)";
export const ILLUSTRATIVE = "(Illustrative drawing)";

const manifest: Record<string, Size> = manifestJson;
const POSTER_EXT = ["jpg", "webp", "avif"];

/** True when the file is in public/ (per the build-time manifest). */
export const hasFile = (path?: string): path is string => !!path && Object.prototype.hasOwnProperty.call(manifest, path);

/** Pixel size of an image in public/, when known. */
export function imageSize(path?: string): { w: number; h: number } | undefined {
  const s = hasFile(path) ? manifest[path] : undefined;
  return s?.w && s?.h ? { w: s.w, h: s.h } : undefined;
}

const written = (alt?: string): alt is string => !!alt && alt.trim().length > 0;

/** "/media/hero.mp4" -> { dir: "/media/", key: "hero" } */
function split(video: string) {
  const slash = video.lastIndexOf("/") + 1;
  const name = video.slice(slash);
  const dot = name.lastIndexOf(".");
  return { dir: video.slice(0, slash), key: dot > 0 ? name.slice(0, dot) : name };
}

const firstFile = (paths: string[]) => paths.find((p) => hasFile(p));

/** The film's poster (the slot's photo wins) and its optional portrait files. */
function filmFiles(video: string, src?: string) {
  const { dir, key } = split(video);
  const poster = hasFile(src) ? src : firstFile(POSTER_EXT.map((e) => `${dir}${key}.poster.${e}`));
  const portrait = firstFile([`${dir}${key}.portrait.mp4`, `${dir}${key}.portrait.webm`]);
  const portraitPoster = portrait ? firstFile(POSTER_EXT.map((e) => `${dir}${key}.portrait.poster.${e}`)) : undefined;
  return { poster, portrait, portraitPoster };
}

export function resolveMedia(slot: MediaSlot, opts: ResolveOptions = {}): ResolvedMedia {
  const { src, video, alt, drawing = "elevation" } = slot;
  if (written(alt) && hasFile(video)) {
    const { poster, portrait, portraitPoster } = filmFiles(video, src);
    if (poster) {
      const size = imageSize(poster);
      if (opts.film === "still") {
        return { kind: "photo", src: poster, alt: alt.trim(), ...size, stock: isStock(poster, video) };
      }
      return {
        kind: "film", video, portrait, poster, portraitPoster, alt: alt.trim(), ...size,
        stock: isStock(video, poster, portrait, portraitPoster),
      };
    }
  }
  if (written(alt) && hasFile(src)) {
    return { kind: "photo", src, alt: alt.trim(), ...imageSize(src), stock: isStock(src) };
  }
  return { kind: "drawing", drawing };
}

/** The tag for what actually renders: stock media, a drawing, or null for the firm's own pictures. */
export function tagFor(media: ResolvedMedia): string | null {
  if (media.kind === "drawing") return ILLUSTRATIVE;
  return media.stock ? REPRESENTATIVE : null;
}

/**
 * The label for a slot, for sections that caption outside the picture:
 * "(Representative image)", "(Illustrative drawing)" or null.
 */
export const mediaTag = (slot: MediaSlot, opts?: ResolveOptions) => tagFor(resolveMedia(slot, opts));

/** A photograph (or any listed file) exists and has its description. */
export const hasPhoto = (src: string | undefined, alt: string | undefined) => hasFile(src) && written(alt);

/** The slot would play a film. */
export const hasFilm = (video: string | undefined, alt: string | undefined, src?: string) =>
  resolveMedia({ src, video, alt }).kind === "film";

/** The slot shows a real film or photograph rather than its drawing. */
export const hasMedia = (src: string | undefined, alt: string | undefined, video?: string) =>
  resolveMedia({ src, video, alt }).kind !== "drawing";
