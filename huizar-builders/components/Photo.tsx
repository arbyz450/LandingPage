import Image from "next/image";
import availableJson from "@/content/images.generated.json";

const available: string[] = availableJson;

const present = new Set(available);

/**
 * A photograph is shown only when the file exists AND it has a written
 * description, so no image ever goes live without honest alt text.
 */
export const hasPhoto = (src: string, alt: string) => present.has(src) && alt.trim().length > 0;

type Props = {
  src: string;
  alt: string;
  /** Which architectural drawing shows until the real photograph exists. */
  drawing?: "elevation" | "plan" | "section";
  /** Rendered width hint, so the browser downloads the right size. */
  sizes?: string;
  /** Load immediately (use only for the first image on screen). */
  priority?: boolean;
  className?: string;
};

const GRID =
  "linear-gradient(rgba(156,188,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(156,188,255,0.07) 1px, transparent 1px)";

/**
 * A photograph served through next/image (resized, AVIF/WebP, lazy-loaded).
 * Until the file exists in public/images (and has alt text), an architectural
 * drawing shows instead, and no request is made for the missing file.
 */
export default function Photo({ src, alt, drawing = "elevation", sizes = "100vw", priority, className = "" }: Props) {
  // Keep a caller's absolute positioning; otherwise position for next/image's fill.
  const position = /\babsolute\b/.test(className) ? "" : "relative";
  if (hasPhoto(src, alt)) {
    return (
      <div className={`${position} overflow-hidden bg-navy-900 ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`${position} overflow-hidden bg-navy-900 bg-cover bg-center ${className}`}
      style={{
        backgroundImage: `url(/blueprints/${drawing}.svg), ${GRID}, radial-gradient(120% 90% at 70% 20%, #14305f 0%, #071630 60%, #040b18 100%)`,
        backgroundSize: "cover, 80px 80px, 80px 80px, cover",
      }}
    />
  );
}
