# Huizar Builders: Class A office building contractor website

A Next.js 14 + Tailwind site for Huizar Builders, a general contractor for Class A office
buildings, corporate headquarters, executive floors and office repositioning. Navy, cobalt and
white, editorial type, and scroll choreography built on GSAP ScrollTrigger and Lenis
(see [RESEARCH.md](./RESEARCH.md)).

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

Every page has its own title, description, canonical URL, Open Graph image and JSON-LD
(GeneralContractor, WebSite, Service, BreadcrumbList, CollectionPage, FAQPage). The sitemap
and robots file are generated from `content/site.ts`; preview deployments are kept out of
search results.

## Design and voice
- **Editorial, restrained**: one fluid type scale (`text-display-*`), Libre Bodoni headlines over
  Archivo, generous whitespace, line-drawn architectural plates until real photography exists.
- **Office-buyer vocabulary**: Class A, headquarters, executive floor, tenant improvement, spec
  suite, occupied building, preconstruction. The word "luxury" stays out of headings because
  office buyers do not search that way; the high end shows through the vocabulary and design.
- **Honest by construction**: no invented projects, stats, testimonials, awards or years in
  business. Process commitments are marked `TODO-CONFIRM` in `content/site.ts`. A photo only
  appears once the file exists **and** its alt text is written.
- **Motion**: the hero plays in pure CSS on first paint; everything else is set up lazily as
  sections approach. Reduced-motion users get a static page. Lenis is skipped on touch screens.

Lighthouse on the local production build (placeholder drawings): see the latest numbers in
the commit message or rerun `npx lighthouse@12 http://localhost:3000/`.

## Run it

```bash
cd huizar-builders
npm install
npm run dev        # http://localhost:3000
```

Deploy on Vercel with **Root Directory** set to `huizar-builders`.

## Launch checklist (edits are in `content/site.ts` unless noted)

**Blockers**
1. **CSLB license**: `licenseNumber` and `licenseClass`. California treats a website as
   advertising, so the number must be shown. It appears in the footer of every page, linked to
   CSLB's public lookup, and in the structured data.
2. **Domain**: set `NEXT_PUBLIC_SITE_URL` in Vercel (Production) to the real domain, and
   redirect the other host (www or bare) to it. Canonicals, sitemap and schema all use it.
3. **Confirm every `TODO-CONFIRM`** line with the owner: principal involvement, early pricing,
   line-item budgets and open-book terms, weekly written reports, occupied-building and
   after-hours work, confidentiality, the $1M minimum (must match the lowest budget band),
   and whether the firm builds ground-up office buildings. If not, delete that service; the
   menu, footer, sitemap and form update automatically.
4. **Market**: `CITY` (one city, used in titles) and `AREA` (used in copy and schema), plus
   `site.areas` and optionally `site.submarkets` (for example Century City, Westlake Village).
5. **Inquiry email**: set `RESEND_API_KEY`, `LEAD_EMAIL` and `FROM_EMAIL` in Vercel.

**Photography** (the single biggest high-end signal). Professional architectural photos of the
firm's own work only, at least 2400px wide, JPG under about 600 KB, in `public/images/`. Write
a literal `imageAlt` for each (for example "Reception with a stone desk and oak slat ceiling");
the photo stays hidden while the alt is empty.

| File | Field in `content/site.ts` |
|---|---|
| `hero.jpg` | `hero.image` / `hero.imageAlt` |
| `studio.jpg` | `studio.image` / `studio.imageAlt` / `studio.photoCaption` |
| `service-office-buildings.jpg` | Ground-up service |
| `service-headquarters.jpg` | Headquarters service |
| `service-interiors.jpg` | Interiors service |
| `service-repositioning.jpg` | Renovation service |
| `service-preconstruction.jpg` | Preconstruction service |

**Projects**: add them to `projects` as monograph captions ("Confidential law firm · Century
City · 32,000 sq ft · 2 floors"). Once any exist, they replace the "Who we build for" section.

**Contact**: `phone`, `email`, `address`, `linkedin`. Each appears only once filled in.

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
