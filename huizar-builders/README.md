# Huizar Builders: Class A office building contractor website

A Next.js 14 (App Router) + Tailwind 3 site for Huizar Builders, a general contractor for Class A
office buildings, corporate headquarters, office interiors and repositioning in Los Angeles and
Ventura County. The design, "Blue Hour Monograph", is minimal and calm: a white page, navy plates,
one sapphire satin gradient, hairline Bodoni capitals, frameless pictures and silent looping films,
with scroll choreography built on GSAP ScrollTrigger and Lenis (see [RESEARCH.md](./RESEARCH.md)).

## Pages

| URL | Purpose | Target search |
|---|---|---|
| `/` | Home | office building contractor, Class A office contractor |
| `/services` | Services hub | office construction services |
| `/services/office-buildings` | Ground-up | office building construction, core and shell, build-to-suit |
| `/services/corporate-headquarters` | HQ & executive floors | corporate headquarters construction, executive floor, boardroom |
| `/services/office-interiors` | Interiors & TIs | Class A office tenant improvements, office build-out |
| `/services/office-renovation` | Owners & asset managers | office building renovation, repositioning, lobby, spec suites |
| `/services/preconstruction` | Early budgets | office preconstruction services |
| `/credits` | Image credits for the placeholder stock media (noindex, not in the sitemap) | none |

Every indexed page has one H1, its own title, description, canonical URL, Open Graph image and
JSON-LD (GeneralContractor, WebSite, Service, BreadcrumbList, CollectionPage, FAQPage). The sitemap
and robots file are generated from `content/site.ts`; preview deployments are kept out of search.

## Structure

```
app/
  layout.tsx            fonts (Bodoni Moda + Manrope via next/font), metadata, Lenis
  globals.css           design tokens, surfaces, type roles, buttons, links, hairlines, forms, motion
  page.tsx              home: Hero, About, Expertise, Commitments, Work, Statement, Process, Faq, Inquiry
  services/page.tsx     services hub; services/[slug]/page.tsx one page per service (+ JumpLink.tsx)
  credits/page.tsx      image credits for the placeholder media
  not-found.tsx         404 plate
  api/inquiry/route.ts  inquiry form endpoint (Resend)
  **/opengraph-image.tsx  social images (lib/ogImage.tsx, fonts in assets/fonts)
components/
  Navbar.tsx            fixed bar (tone follows data-header), menu overlay; exports scrollToId, Arrow
  Hero.tsx              sticky film plate the firm section slides over
  About, Expertise, Commitments, Work, Statement, Process, Faq, Inquiry, Footer   home sections
  ServiceHero.tsx       opening plate of inner pages (+ ServiceHero.module.css)
  blueprintMarkup.ts    the inline elevation drawing (heroes without media, 404)
  media/Media.tsx       every picture slot: film, photo or drawing (see the header comment)
  media/Film.tsx        muted inline loop with a held poster and a pause control
  media/Drawing.tsx     the drawing placeholder (public/blueprints/*.svg)
  media/parts.tsx       the in-picture tag and box classes (+ Media.module.css)
  motion/Lines.tsx      masked title lines; RevealScope.tsx reveals for server pages; SmoothScroll.tsx Lenis
content/
  site.ts               all copy, contact details and media slots
  credits.ts            every placeholder stock file, its author, source and licence
  images.generated.json written by scripts/scan-images.mjs (which files exist, and their sizes)
lib/
  gsap.ts               gsap, ScrollTrigger, useDeferredGSAP, MOTION / DESKTOP / LARGE queries
  reveal.ts             shared scroll reveals: data-lines, data-fade, data-wipe, data-strip, data-img, data-rule, data-count
  media.ts              resolves a slot to film / photo / drawing; tags "(Representative image)"
  filmRegistry.ts       film concurrency (3 desktop, 1 phone), tab hiding and data-covered
  seo.ts, ogImage.tsx   metadata, JSON-LD and social images
public/
  images/               photographs and film posters    media/  films    blueprints/  drawings
scripts/
  scan-images.mjs       lists the media in public/ (before dev and build)
  check-launch.mjs      warns, before every build, about details still missing from content/site.ts
```

## Design and voice
- **Blue Hour Monograph**: Bodoni Moda (hairline capitals, italic lines) over Manrope at 17px/1.85.
  Navy plates inset from the page, one 140deg navy-to-cobalt satin for filled buttons and the
  "Who we serve" band, centre-weighted hairlines under titles, underlined caps text links for
  secondary actions, and at most one filled button per section.
- **Office-buyer vocabulary**: Class A, headquarters, executive floor, tenant improvement, spec
  suite, occupied building, preconstruction. The word "luxury" stays out of headings.
- **Honest by construction**: no invented projects, numbers, clients, testimonials or awards.
  Process commitments are marked `TODO-CONFIRM` in `content/site.ts`. Stock pictures and films are
  always tagged "(Representative image)" and never captioned as the firm's work, and the files are
  kept out of image search (an `X-Robots-Tag` header in `next.config.js`); the architectural
  drawings that stand in where no picture exists are tagged "(Illustrative drawing)".
- **Motion**: the hero plays in pure CSS on first paint; everything else is set up lazily as
  sections approach. Films start after load, play only when half on screen, pause off screen, when
  covered or when the tab is hidden, and always have a pause button. Reduced motion, Save-Data and
  2G get still posters and a static page. Lenis is skipped on touch screens.
- **Accessibility**: WCAG 2.2 AA contrast pairs, 44px targets, visible focus, the menu traps focus
  and closes on Esc, and reveals never hide a focused control.

## Run it

```bash
cd huizar-builders
npm install
npm run dev        # http://localhost:3000 (predev scans public/ for media)
npm run build && npm start   # prebuild rescans public/ and runs the launch check
```

Deploy on Vercel with **Root Directory** set to `huizar-builders`.

## Photographs & films

Every picture slot is set in `content/site.ts`. A slot shows, first match wins: its **film** (the
video file exists, `imageAlt` is written and a poster exists: the slot's `image`, which must be the
film's first frame), its **photograph** (`image` exists and `imageAlt` is written), or an
**architectural drawing**. `scripts/scan-images.mjs` lists the files in `public/` before every dev
and build run, so a missing file never produces a URL.

A film `media/{key}.mp4` comes with variants, which are cuts of the same film and not films of
their own (the scan does not count `.sm.`, `.portrait.` or `.poster.` files separately):
- **`media/{key}.sm.mp4`**, a smaller copy: H.264, `+faststart`, silent, long side at most
  1280 px, about 0.8 to 1.2 Mb/s, with the same duration and the same first frame as the main file,
  so the same poster serves both. It plays whenever the film box's longest side in CSS pixels,
  times the device pixel ratio, is at most 1400 (decided when the film starts, not by a phone media
  query alone).
- **`media/{key}.portrait.mp4`**, an optional 9:16 cut, with its first frame as
  `media/{key}.portrait.poster.jpg`. Only the hero has one; on phones it wins over the other two.

**Every file below is a placeholder**: licensed stock (Mixkit films, Wikimedia Commons photographs)
that does not show Huizar Builders' work. Each renders with the tag "(Representative image)" and is
credited on `/credits`. "What it shows" is the literal description used as the `imageAlt`.

| Slot (`content/site.ts`) | File(s) | What it shows | Source / licence | Status |
|---|---|---|---|---|
| `hero` | `media/hero.mp4` + `media/hero.sm.mp4`, `images/hero.jpg` (poster), `media/hero.portrait.mp4` + `media/hero.portrait.poster.jpg` (phones) | Glass high-rise against a deep blue evening sky, seen from below | Mixkit, "Skyscrapers during darkness falls at night", Mixkit Stock Video Free License | placeholder |
| `about` | `media/studio.mp4` + `media/studio.sm.mp4`, `images/studio.jpg` | Corner of a blue glass tower at dusk, seen from below | Mixkit, "Tall building full of windows at dusk", Mixkit licence | placeholder |
| `services[office-buildings]` | `media/service-office-buildings.mp4` + `.sm.mp4`, `images/service-office-buildings.jpg` | Aerial view of a construction site with tower cranes at dusk | Mixkit, "Construction zone in a city in an aerial shot", Mixkit licence | placeholder |
| `services[office-buildings].detailImage` | `images/service-office-buildings-detail.jpg` | Mobile crane silhouetted against a clear dusk sky | Reinhold Möller (Ermell), Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `services[corporate-headquarters]` | `media/service-headquarters.mp4` + `.sm.mp4`, `images/service-headquarters.jpg` | Blue glass tower under a grey sky, seen from the street | Mixkit, "Skyscraper in the city seen when walking the street", Mixkit licence | placeholder |
| `services[corporate-headquarters].detailImage` | `images/service-headquarters-detail.jpg` | Glass curtain walls of office buildings, lit from inside, in a blue evening sky | Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `services[office-interiors]` | `images/service-interiors.jpg` | Concert-hall foyer with a glass-balustraded staircase, stone columns and a curved, lit ceiling | Reinhold Möller (Ermell), Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `services[office-interiors].detailImage` | `images/service-interiors-detail.jpg` | Glass atrium roof on a steel frame, seen from below | Reinhold Möller (Ermell), Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `services[office-renovation]` | `media/service-repositioning.mp4` + `.sm.mp4`, `images/service-repositioning.jpg` | Dark glass tower under an overcast sky, seen from below | Mixkit, "Huge building covered by windows shot from below", Mixkit licence | placeholder |
| `services[preconstruction]` | `media/service-preconstruction.mp4` + `.sm.mp4`, `images/service-preconstruction.jpg` | A hand pointing to a floor plan on a set of architectural drawings | Mixkit, "Pointing to blueprints", Mixkit licence | placeholder |
| `servicesHub` | `images/services.jpg` | Downtown Los Angeles office towers seen from below | Tuxyso, Wikimedia Commons, CC BY-SA 3.0 | placeholder |
| `audiences[owners]` | `images/audience-owners.jpg` | New glass tower (a residential building) on a river waterfront, cranes beside it | Chris Woodrich, Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `audiences[occupiers]` | `images/audience-occupiers.jpg` | Two glass office towers at blue hour, lit from inside | Martin Falbisoner, Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `audiences[asset-managers]` | `images/audience-asset-managers.jpg` | Glass skywalk between two glass office towers, seen from below against a clear, pale blue sky | Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `audiences[advisers]` | `images/audience-advisers.jpg` | Steel cables fanning down from a truss against a deep blue sky | Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0 | placeholder |
| `processMedia` | `media/process.mp4` + `.sm.mp4`, `images/process.jpg` | Tower crane beside a building under construction | Mixkit, "Construction crane with an airplane flying past", Mixkit licence | placeholder |
| `faqMedia` | `images/faq.jpg` | Two glass office facades converging toward the sky | Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0 | placeholder |

Office renovation and preconstruction have no `detailImage`; their overview figure shows the
service's drawing, tagged "(Illustrative drawing)".

**Choosing stock photographs** (only while the firm's own are missing): CC BY or CC BY-SA, at least
2560 px wide. Credit the author the licensor asks for, which on Commons is the `author=` of the
`{{self|...}}` licence line or a credit-line template, not only the uploader's user name. Use a file
tagged `FoP-*` (freedom of panorama) only if it shows architecture alone: never one whose subject
is a sculpture or other artwork, a logo or legible signage. Describe literally what it shows: a
residential tower is not an office building.

**To replace a placeholder** with the firm's own photograph or film:
1. Overwrite the file in `public/images/` or `public/media/` under the same name. Photographs:
   2560 px wide (the largest size served), JPG at quality about 85. Films: H.264 MP4, muted, 6 to
   12 s seamless loop, 1920 px wide, under about 5 MB, with the poster JPG being its exact first
   frame, e.g. `ffmpeg -i public/media/hero.mp4 -frames:v 1 -q:v 2 public/images/hero.jpg`, plus
   its smaller copy, e.g. `ffmpeg -i public/media/hero.mp4 -vf "scale='if(gte(iw,ih),1280,-2)':'if(gte(iw,ih),-2,1280)'" -c:v libx264 -preset slow -b:v 1M -maxrate 1.2M -bufsize 2M -pix_fmt yuv420p -an -movflags +faststart public/media/hero.sm.mp4`
   (or delete the old `.sm.mp4`, and the film plays its main file everywhere).
2. Update its `imageAlt` in `content/site.ts` with a literal description of the new picture (and
   `photoCaption`, where the slot has one). A slot with an empty `imageAlt` shows its drawing.
3. Delete its entry in `content/credits.ts` (with its `poster` and `variants`). Without an entry
   the picture is no longer tagged "(Representative image)" and no longer listed on `/credits`; the
   footer's "Image credits" link disappears once no credited file remains.
4. Run `npm run build` (it rescans `public/`). Optimised images are cached for 31 days
   (`images.minimumCacheTTL` in `next.config.js`) under the file's name, so a picture replaced under
   the same name can show its old version until then: on a self-hosted server delete
   `.next/cache/images` when deploying it (and purge any CDN in front of the site), or give the new
   file a new name and update its path in `content/site.ts`.
5. Once no placeholder is left, delete the `headers()` block in `next.config.js`, which keeps the
   stock files out of image search, so the firm's own photographs can be found there.

**`/credits`** lists every credited file that exists, grouped into films and photographs, with its
still, author, source link, licence link and the changes made. The Creative Commons licences
require this credit for as long as those photographs are used.

## Launch checklist (edits are in `content/site.ts` unless noted)

`scripts/check-launch.mjs` runs after the media scan before every build (`prebuild`; run it on its
own with `npm run check-launch`). While `content/site.ts` still has an empty `licenseNumber`,
`licenseClass`, `phone`, `email` or `address`, or any `TODO-CONFIRM` line, it prints a WARNING block
in the build log listing each one with its line number. It does not stop the build (previews must
still deploy); set `LAUNCH_CHECK=strict` in the production environment to make it fail instead.

**Blockers**
1. **CSLB license**: `licenseNumber` and `licenseClass`. California treats a website as
   advertising, so the number must be shown. It appears in the footer of every page, linked to
   CSLB's public lookup, and in the structured data.
2. **Domain**: set `NEXT_PUBLIC_SITE_URL` in Vercel (Production) to the real domain, and
   redirect the other host (www or bare) to it. Canonicals, sitemap and schema all use it.
3. **Confirm every `TODO-CONFIRM`** line with the owner, then delete its marker: principal
   involvement, early pricing, line-item budgets and open-book terms, weekly written reports,
   occupied-building and after-hours work, confidentiality, the inquiry budget bands, and
   whether there is a minimum project size (the FAQ names no figure; if there is one, state it
   there and make it the lowest budget band). Also whether the firm builds ground-up office
   buildings. If not, delete that service; the menu, footer, sitemap and form update
   automatically.
4. **Market**: `CITY` (one city, used in titles) and `AREA` (used in copy and schema), plus
   `site.areas` and optionally `site.submarkets` (for example Century City, Westlake Village).
5. **Inquiry email**: set `RESEND_API_KEY`, `LEAD_EMAIL` and `FROM_EMAIL` in Vercel.
6. **Placeholder media**: every placeholder in the table above must be replaced with the firm's
   own photography or film, or kept credited (its `content/credits.ts` entry and the `/credits`
   page stay in place, and it keeps its "(Representative image)" tag). When the last one is
   replaced, remove the image-search block in `next.config.js` (see "Photographs & films").

**Photography** is the single biggest high-end signal: professional architectural photographs and
short films of the firm's own work only.

**Projects**: add them to `projects` as monograph captions (name, type, location, details, image,
optional video). Only real projects, with the owner's permission. Once any exist, they replace the
"Who we build for" section, which becomes "Selected work".

**Testimonials and recognition**: `testimonials` and `recognition` stay hidden while empty; add
only real, attributable quotes and awards.

**Contact**: `phone`, `email`, `address`, `linkedin`, `instagram`. Each appears only once filled in.

## Off-site SEO (after launch)
1. **Google Business Profile** under the exact legal business name, no added keywords. Primary
   category "General contractor"; set as a service-area business if clients do not visit the
   office. Add the five services with the same names as the site, real photos only, and ask
   real B2B clients (owners, property managers, owner's reps) for reviews.
2. **Consistent name, address and phone** on the site, GBP, LinkedIn, CSLB, BuildZoom and The
   Blue Book, which own much of the local search results for contractors.
3. **Search Console**: verify the domain, submit `/sitemap.xml`, and watch which queries bring
   impressions before writing more pages.
4. **Later pages, only with real substance**: an About page with the principal's name and photo;
   case studies; and insight articles for owners (for example "From signed lease to move-in: an
   office build-out timeline"). No thin city pages.
