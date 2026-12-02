# Huizar Builders: luxury custom home website

A one-page Next.js 14 + Tailwind site for Huizar Builders, styled after how high-end
custom home builders present themselves to high-net-worth clients
(see [RESEARCH.md](./RESEARCH.md)).

## Run it

```bash
cd huizar-builders
npm install
npm run dev        # http://localhost:3000
```

Deploy on Vercel with **Root Directory** set to `huizar-builders`.

## Before launch (all edits are in `content/site.ts`)

1. **Photos** — the most important step. Add professional photographs (twilight exteriors
   and editorial interiors, at least 2400px wide, JPG under about 600 KB) to `public/images/`:
   | File | Used for |
   |---|---|
   | `hero.jpg` | Full-screen opening image |
   | `residence-1.jpg` … `residence-4.jpg` | Selected Residences |
   | `craft.jpg` | Detail shot beside the Process section |
   | `interior.jpg` | Background of the principal's note |

   Until a file exists, a dark placeholder shows. Use only photos of Huizar's own
   built work, never stock photos or renderings presented as finished homes.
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
