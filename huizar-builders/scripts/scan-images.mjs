// Lists the photographs (public/images) and films (public/media) that exist, so
// the site only requests files that are really there; anything missing shows
// its architectural drawing instead. Runs before `npm run dev` and `npm run build`.
import { existsSync, readdirSync, writeFileSync } from "node:fs";

const list = (dir, pattern) => {
  const url = new URL(`../public/${dir}/`, import.meta.url);
  if (!existsSync(url)) return [];
  return readdirSync(url).filter((f) => pattern.test(f)).map((f) => `/${dir}/${f}`);
};

const files = [
  ...list("images", /\.(jpe?g|png|webp|avif)$/i),
  ...list("media", /\.(mp4|webm)$/i),
].sort();

writeFileSync(
  new URL("../content/images.generated.json", import.meta.url),
  JSON.stringify(files, null, 2) + "\n"
);
const films = files.filter((f) => f.startsWith("/media/")).length;
console.log(`Found ${files.length - films} photograph(s) and ${films} film(s).`);
