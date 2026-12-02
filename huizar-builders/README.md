# Huizar Builders: luxury custom home website

A one-page Next.js 14 + Tailwind site for Huizar Builders in navy and white, with
award-site scroll choreography built on GSAP ScrollTrigger and Lenis smooth scrolling
(see [RESEARCH.md](./RESEARCH.md)).

## Scroll effects
- Preloader: wordmark rises while a counter runs to 100, then lifts away like a curtain
- Hero: a blueprint elevation draws itself line by line; headline words rise; parallax on scroll
- Studio statement pins while each word lights up in turn
- Expanding window: a framed image opens to full screen, pushing the headline apart
- Residences: pinned horizontal gallery with photos drifting inside their frames and a live counter
- Services: oversized type that slides with the scroll, rows that flood navy on hover, and a
  floating preview image that follows the cursor
- Process: cards that stick and stack, each receding as the next slides over it
- Footer: revealed beneath the page as it scrolls away, with a giant rising wordmark
- Custom cursor, magnetic buttons, full-screen menu, scroll progress line, hide-on-scroll nav

All motion is switched off for visitors who set "reduce motion" on their device, and the
heavier pinned effects fall back to simple vertical layouts on phones.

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
   | `service-1.jpg` … `service-6.jpg` | Preview that follows the cursor over each service |
   | `interior.jpg` | Background of the principal's note |

   Until a file exists, an architectural blueprint drawing shows in its place. Use only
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
