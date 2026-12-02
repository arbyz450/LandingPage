// Lists the photographs present in public/images so the site only requests
// images that exist; anything missing shows its blueprint drawing instead.
// Runs automatically before `npm run dev` and `npm run build`.
import { readdirSync, writeFileSync } from "node:fs";

const files = readdirSync(new URL("../public/images/", import.meta.url))
  .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
  .map((f) => `/images/${f}`)
  .sort();

writeFileSync(
  new URL("../content/images.generated.json", import.meta.url),
  JSON.stringify(files, null, 2) + "\n"
);
console.log(`Found ${files.length} photograph(s) in public/images.`);
