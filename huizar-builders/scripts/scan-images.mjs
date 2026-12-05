// Writes content/images.generated.json: the photographs, films and poster
// stills that really exist in public/images and public/media, so pages resolve
// their media at build time and never request a file that is not there
// (lib/media.ts reads it; a slot without its file shows its drawing instead).
//
//   { "/images/hero.jpg": { "w": 3840, "h": 2160 }, "/media/hero.mp4": {} }
//
// Images carry their pixel size (read from the file header, EXIF orientation
// applied); films carry {}. Runs before `npm run dev` and `npm run build`.
import { closeSync, existsSync, openSync, readFileSync, readSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const FILM = /\.(mp4|webm)$/i;

/** Reads the first `bytes` of a file (enough for any header we parse). */
function head(path, bytes) {
  const fd = openSync(path, "r");
  try {
    const size = Math.min(bytes, statSync(path).size);
    const buf = Buffer.alloc(size);
    readSync(fd, buf, 0, size, 0);
    return buf;
  } finally {
    closeSync(fd);
  }
}

/** EXIF orientation (1–8) from an APP1 segment, or 1. */
function exifOrientation(buf, start, end) {
  if (buf.toString("latin1", start, start + 6) !== "Exif\0\0") return 1;
  const tiff = start + 6;
  const le = buf.toString("latin1", tiff, tiff + 2) === "II";
  const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
  const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
  if (tiff + 8 > end) return 1;
  const ifd = tiff + u32(tiff + 4);
  if (ifd + 2 > end) return 1;
  const count = u16(ifd);
  for (let i = 0; i < count; i++) {
    const entry = ifd + 2 + i * 12;
    if (entry + 12 > end) break;
    if (u16(entry) === 0x0112) return u16(entry + 8) || 1;
  }
  return 1;
}

function jpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  let orientation = 1;
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xff) { i++; continue; } // fill byte
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    if (marker === 0xd9 || marker === 0xda) break; // end of image / start of scan
    const length = buf.readUInt16BE(i + 2);
    if (marker === 0xe1) orientation = exifOrientation(buf, i + 4, Math.min(buf.length, i + 2 + length));
    const sof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (sof && i + 9 <= buf.length) {
      const h = buf.readUInt16BE(i + 5);
      const w = buf.readUInt16BE(i + 7);
      return orientation >= 5 ? { w: h, h: w } : { w, h };
    }
    i += 2 + length;
  }
  return null;
}

function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47 || buf.toString("latin1", 12, 16) !== "IHDR") return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

function webpSize(buf) {
  if (buf.length < 30 || buf.toString("latin1", 0, 4) !== "RIFF" || buf.toString("latin1", 8, 12) !== "WEBP") return null;
  const chunk = buf.toString("latin1", 12, 16);
  if (chunk === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const [b0, b1, b2, b3] = [buf[21], buf[22], buf[23], buf[24]];
    return { w: 1 + (((b1 & 0x3f) << 8) | b0), h: 1 + (((b3 & 0xf) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)) };
  }
  if (chunk === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  return null;
}

function avifSize(buf) {
  // ISO-BMFF: the primary item's 'ispe' property holds its width and height.
  const at = buf.indexOf("ispe", 0, "latin1");
  if (at < 0 || at + 16 > buf.length) return null;
  return { w: buf.readUInt32BE(at + 8), h: buf.readUInt32BE(at + 12) };
}

function imageSize(path) {
  const ext = path.split(".").pop().toLowerCase();
  try {
    if (ext === "png") return pngSize(head(path, 64));
    if (ext === "webp") return webpSize(head(path, 64));
    if (ext === "avif") return avifSize(head(path, 64 * 1024));
    // A JPEG's size sits after its EXIF/ICC segments, which can be large.
    return jpegSize(readFileSync(path));
  } catch {
    return null;
  }
}

const manifest = {};
const missingSize = [];

for (const dir of ["images", "media"]) {
  const url = new URL(`../public/${dir}/`, import.meta.url);
  if (!existsSync(url)) continue;
  for (const name of readdirSync(url).sort()) {
    const key = `/${dir}/${name}`;
    if (IMAGE.test(name)) {
      const size = imageSize(fileURLToPath(new URL(name, url)));
      if (size && size.w > 0 && size.h > 0) manifest[key] = size;
      else { manifest[key] = {}; missingSize.push(key); }
    } else if (dir === "media" && FILM.test(name)) {
      manifest[key] = {};
    }
  }
}

const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
const out = new URL("../content/images.generated.json", import.meta.url);
const json = JSON.stringify(sorted, null, 2) + "\n";
// Rewrite only on change, so a dev server is not sent a needless reload.
if (!existsSync(out) || readFileSync(out, "utf8") !== json) writeFileSync(out, json);

// Counts. A film is a main loop, /media/{key}.mp4. Its variants are cuts of the
// same film, not films of their own: {key}.sm.mp4 (smaller copy for small
// frames), {key}.portrait.mp4 (9:16 cut) and their {key}.*.poster.* stills.
// A film has a poster when /images/{key}.jpg or /media/{key}.poster.* exists.
const paths = Object.keys(sorted);
const VARIANT = /\.(sm|portrait|poster)\./;
const mediaFilms = paths.filter((p) => p.startsWith("/media/") && FILM.test(p));
const films = mediaFilms.filter((p) => !VARIANT.test(p));
const portraits = mediaFilms.filter((p) => /\.portrait\./.test(p));
const smalls = mediaFilms.filter((p) => /\.sm\./.test(p));
/** "/media/hero.portrait.mp4" -> "hero" (keys never contain a dot). */
const keyOf = (p) => p.slice(p.lastIndexOf("/") + 1).split(".")[0];
const posterFor = (film) => {
  const key = keyOf(film);
  return [`/images/${key}.jpg`, `/media/${key}.poster.jpg`, `/media/${key}.poster.webp`, `/media/${key}.poster.avif`].some((p) => p in sorted);
};
const posters = paths.filter((p) => p.startsWith("/media/") && IMAGE.test(p)).length;
const photos = paths.filter((p) => p.startsWith("/images/")).length;
const withPoster = films.filter(posterFor).length;
console.log(
  `Found ${photos} photograph(s), ${films.length} film(s) (${withPoster} with a poster, ${smalls.length} small cut(s), ${portraits.length} portrait cut(s)) and ${posters} poster still(s) in /media.`
);
if (missingSize.length) console.warn(`Could not read the pixel size of: ${missingSize.join(", ")}`);
const noPoster = films.filter((f) => !posterFor(f));
if (noPoster.length) console.warn(`Film(s) with no /images/{key}.jpg or /media/{key}.poster.jpg (shown only if their slot's photo exists): ${noPoster.join(", ")}`);
const mainOf = (variant) => films.find((f) => keyOf(f) === keyOf(variant));
const orphans = [...smalls, ...portraits].filter((v) => !mainOf(v));
if (orphans.length) console.warn(`Variant(s) with no main film /media/{key}.mp4 (never played): ${orphans.join(", ")}`);
const noSmall = films.filter((f) => !smalls.some((s) => keyOf(s) === keyOf(f)));
if (noSmall.length) console.warn(`Film(s) with no smaller copy /media/{key}.sm.mp4 (small frames play the full file): ${noSmall.join(", ")}`);
