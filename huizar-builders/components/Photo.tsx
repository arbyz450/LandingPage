import Image from "next/image";
import availableJson from "@/content/images.generated.json";
import LiveVideo from "./LiveVideo";

const present = new Set<string>(availableJson);

/**
 * A photograph or film is shown only when the file exists AND it has a
 * written description, so nothing goes live without honest alt text.
 */
export const hasPhoto = (src: string | undefined, alt: string) => !!src && present.has(src) && alt.trim().length > 0;
export const hasMedia = (src: string | undefined, alt: string, video?: string) => hasPhoto(src, alt) || hasPhoto(video, alt);

type Props = {
  src?: string;
  alt: string;
  /** A short silent film (public/media/*.mp4). Plays on its own, muted and looping, once the file exists. */
  video?: string;
  /** Which architectural drawing shows until a photograph or film exists. */
  drawing?: "elevation" | "plan" | "section";
  /** Rendered width hint, so the browser downloads the right size. */
  sizes?: string;
  /** Load immediately (use only for the first image on screen). */
  priority?: boolean;
  /** Slow, ambient movement on the placeholder drawing, so it reads as live. */
  ambient?: boolean;
  className?: string;
};

/**
 * Media in three states, best first: a live film (muted, looping, inline, no
 * play button, like a moving photograph); a photograph served through
 * next/image; or, until either exists, an architectural drawing that drifts
 * slowly, so the page never shows an empty frame and never requests a file
 * that is not there.
 */
export default function Photo({ src, alt, video, drawing = "elevation", sizes = "100vw", priority, ambient = true, className = "" }: Props) {
  // Keep a caller's absolute positioning; otherwise position for next/image's fill.
  const position = /\babsolute\b/.test(className) ? "" : "relative";
  const photo = hasPhoto(src, alt);
  if (video && hasPhoto(video, alt)) {
    return <LiveVideo src={video} poster={photo ? src : undefined} label={alt} className={`${position} ${className}`} />;
  }
  if (photo && src) {
    return (
      <div className={`${position} overflow-hidden bg-navy-900 ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className={`${position} overflow-hidden bg-navy-900 ${className}`}>
      <div
        className={`absolute -inset-[4%] bg-cover bg-center ${ambient ? "ambient" : ""}`}
        style={{
          backgroundImage: `url(/blueprints/${drawing}.svg), radial-gradient(120% 90% at 70% 15%, #173a74 0%, #0c2147 45%, #071630 100%)`,
          backgroundSize: "cover, cover",
        }}
      />
      {ambient && <div className="sweep absolute inset-0" />}
    </div>
  );
}
