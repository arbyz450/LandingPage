# Huizar Builders: luxury custom home website

A one-page Next.js 14 + Tailwind site for Huizar Builders in navy and white, with
award-site scroll choreography built on GSAP ScrollTrigger and Lenis smooth scrolling
(see [RESEARCH.md](./RESEARCH.md)).

## Design principles
The site follows six rules: one art direction, generous whitespace, purposeful imagery,
speed, restrained motion and a clear path to the consultation.
- **One system**: a single fluid type scale (`text-display-*` in `tailwind.config.js`), one
  section rhythm (`.section-y`), navy and white throughout, and azure reserved for small labels
  and a single accent word in the hero.
- **Restrained motion**: every headline uses the same word-rise reveal. Two signature
  moments, the expanding window and the horizontal residences gallery, are the only places
  the page holds still. Cards stack in the process section, and the footer is revealed beneath
  the page. There is no preloader, custom cursor or decorative marquee.
- **Fast**: the hero's opening sequence is pure CSS, so it plays on first paint. Scroll effects
  further down are set up in idle time, one section at a time. Photos are served through
  next/image (resized AVIF/WebP, lazy-loaded), and only photos that exist are requested.
- **Clear UX**: visible navigation on desktop, a full-screen menu on phones, and one call to action
  ("Arrange a Private Consultation") repeated consistently.
- Motion is switched off for visitors who set "reduce motion" on their device, and pinned effects
  become simple vertical layouts on phones.

Lighthouse on the local production build (placeholder drawings, no photos yet):
desktop 100 / 100 / 100 / 100; mobile 96 performance, 100 accessibility, best practices and SEO.

## Run it

```bash
cd huizar-builders
npm install
npm run dev        # http://localhost:3000
```

Deploy on Vercel with **Root Directory** set to `huizar-builders`.

## Before launch (all edits are in `content/site.ts`)

1. **Photos**: the most important step. Add professional photographs (twilight exteriors
   and editorial interiors, at least 2400px wide, JPG under about 600 KB) to `public/images/`:
   | File | Used for |
   |---|---|
   | `hero.jpg` | Full-screen opening image (covers the self-drawing blueprint) |
   | `window.jpg` | The framed image that expands to full screen |
   | `residence-1.jpg` … `residence-4.jpg` | Horizontal Selected Residences gallery |
   | `interior.jpg` | Background of the principal's note |

   Until a file exists, an architectural blueprint drawing shows in its place. The site picks
   up new photos automatically on the next `npm run dev` or `npm run build`. Use only
   photos of Huizar's own built work, never stock photos or renderings presented as finished homes.
2. **Projects**: rename each residence by place or street (for example "Mulholland Residence")
   and give the real square footage. Credit the architect or designer where possible.
3. **Contact**: `phone`, `email`, `address`, `licenseNumber` (CSLB). Each one appears on the
   site only once it is filled in.
4. **Service area**: `serviceArea` currently says "Los Angeles & Ventura County"; confirm it.
5. **Stats, testimonials, press**: optional and hidden while empty. Add only real figures
   and real client quotes, used with the client's permission.
6. **Principal's note**: the quote in `components/Statement.tsx`. Have the owner approve or
   rewrite it, and add his name.
7. **Inquiry email**: copy `.env.example` to `.env.local` (and into Vercel's environment
   variables), then set `RESEND_API_KEY`, `LEAD_EMAIL` and `FROM_EMAIL` (from a domain
   verified in Resend).
