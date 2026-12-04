# Office-building positioning and SEO (December 2026)

Research for the site's move to luxury office buildings. Sources were search results, broker
reports and competitor project pages; several competitor sites (dpr.com, clunegc.com,
howardbuilding.com) and Google's developer docs could not be opened from the research
environment, and no keyword-volume tool was available. Check volumes in Keyword Planner or
Search Console after launch.

## Who buys and how they search
- **High-end office work is relationship- and RFP-driven.** Landlords keep preferred contractor
  lists; corporate teams hire owner's reps (JLL, CBRE, Cresa) before choosing a site. The site's
  main job is to win the shortlist and the verification search ("Huizar Builders", "Huizar
  Builders license"), plus a few qualified non-branded terms. Volume is not the goal.
- **Head terms are owned by national GCs** (McCarthy, Turner, Swinerton) and directories. A new
  site can rank for mid- and long-tail terms that combine an office type, a quality signal and a
  place: "Class A office tenant improvements Los Angeles", "corporate headquarters construction".
- **Two audiences, two vocabularies.** Occupiers search tenant improvement, build-out, executive
  floor, boardroom. Owners and asset managers search repositioning, lobby renovation, amenity
  floor, spec suite. Each gets its own page.
- **Where the money is in LA office**: Century City, Beverly Hills, Brentwood, Santa Monica and
  Playa Vista; finance and law anchor the market and trophy/Class A product takes most leasing
  (Avison Young, Newmark, 2026). In Ventura County: Westlake Village, Thousand Oaks, Camarillo.

## Voice
- Use: Class A, trophy (sparingly), headquarters, executive floor, client floor, boardroom,
  interconnecting stair, core and shell, build-to-suit, spec suite, amenity floor, occupied
  building, after-hours, phasing, long-lead, constructability, work letter, millwork, stone.
- Avoid in headings: "luxury" (pulls residential and furniture intent; used once in body copy on
  the interiors page, where "luxury office interiors" has real intent). Avoid superlatives
  (premier, world-class, best-in-class), sales language (free estimate, affordable) and all
  residential words (home, estate, dream, hillside).
- Wrong-intent terms, also useful as Google Ads negatives: cheap, handyman, cubicle installation,
  modular/portable office, office shed, "executive suites" alone (means serviced offices).

## What changed on the site
- One page per keyword cluster: `/services/office-buildings`, `/corporate-headquarters`,
  `/office-interiors`, `/office-renovation`, `/preconstruction`, plus a `/services` hub so the
  breadcrumbs point at a real page.
- Keyword-bearing H1s (home: "General contractor · [area] Office Buildings built to the standard
  of their address."), one city in each title so titles stay at 60 characters or fewer, and
  descriptions that repeat each page's head term.
- Each page sets its own canonical; the sitemap uses real content dates; preview deployments
  are blocked from indexing; heading text is no longer duplicated for screen readers.
- Proof without invention: four process commitments set as words, not figures (a large "1" or
  "100%" reads as a statistic); "Who we build for" replaces a project gallery until real,
  permitted projects exist; photos require written alt text before they appear.
- Two independent reviews (honesty and SEO/voice) were applied to the copy: absolute promises
  ("built as drawn", "visitors kept clear at all times", "surprises found on paper") were
  softened into how the work is planned, since a website can be read as a representation.

## Off-site
Google Business Profile ("General contractor", service-area business), identical name, address
and phone on CSLB, LinkedIn, BuildZoom and The Blue Book, real B2B reviews only, and the CSLB
license number on every page. FAQ rich results are no longer shown for most sites, so FAQ
markup is kept only because it matches visible text.

---

# How luxury builders design websites for high-net-worth clients

Research behind the Huizar Builders site (December 2026). Firms looked at: Whipple Russell
Architects (LA), McClean Design (Laguna/LA), Plus Development (Beverly Hills), Arya Group /
Ardie Tavangarian (Bel Air), SAOTA, Koru (Aspen), Sharif & Munir (Dallas), Giffin & Crane
(Montecito). The live homepages could not be opened from the research environment, so these
notes come from search results, press coverage and general knowledge of these sites, not a
fresh visual audit.

## What they share
- **Photography carries the site.** Full-bleed, professional twilight or editorial images
  (or a slow, silent looping video). One exceptional image beats ten average ones.
- **Short, quiet headlines.** Eight words or fewer, stating a philosophy rather than an offer
  ("Residences of enduring quality", not "Building your dream home!").
- **Restrained type and colour.** A refined serif for headings, a light sans for body text,
  small widely spaced uppercase labels. Cream, near-black and one muted accent (bronze or stone).
- **Lots of whitespace.** Generous section spacing and narrow text columns.
- **Curated portfolio.** 6–9 homes, named by place or street, with square footage and the
  architect credited. "Additional work available privately" signals discretion and exclusivity.
- **Trust as quiet facts.** Year established, publications (Architectural Digest, Robb Report,
  Dwell), award streaks and architect partnerships, rather than star ratings or review badges.
- **A calm, numbered process** that stresses transparency, a single point of accountability
  and discretion.
- **Invitational CTAs.** "Arrange a Private Consultation", "Begin a Conversation", "Inquire".
- **A short, qualifying inquiry form:** location, property status, project type, timeline and
  an optional "anticipated investment" range. It reads as mutual fit, not a sales pitch.
- **A personal principal.** A note from the owner makes the firm accountable and human.

## What reads as cheap (avoided)
Stock photos, superlatives ("#1", "premier"), exclamation marks, "Free estimate!" buttons,
pop-ups, chat widgets, sticky call bars, Google/Houzz/BBB badge walls, "500+ projects" volume
claims, bright gold gradients, script fonts, carousels, and long forms with CAPTCHAs.

## How the Huizar site applies this
Dark full-screen hero → studio philosophy and commitments → selected residences (editorial
staggered grid) → services → five-step process → principal's note → private inquiry form
→ minimal footer. Palette: ink, bone, sand and bronze. Typefaces: Cormorant Garamond and Jost.

## Round two: motion and the blue-and-white redesign
The reference site supplied (Cabo Build, a design-build firm in Los Cabos) and most builder
sites could not be opened from the research environment, so this round leaned on Awwwards and
Codrops showcases of architecture and real-estate sites (ERA Residence, MERSI, Verticité,
Range Developments, Wallnut). They share one toolset (GSAP ScrollTrigger with Lenis smooth
scrolling) and a recurring vocabulary of effects:
- pinned horizontal galleries for projects
- text that reveals word by word, or lights up as you scroll
- images that open from a small frame to full bleed (clip-path reveals)
- sticky, stacking cards for a process
- oversized type that moves with the scroll
- a footer revealed from beneath the page
- restraint: slow expo easing, no bounce, and smooth scrolling disabled on touch devices

Blue and white palette: deep navy (#040b18 to #1f4280) for authority, pure white and a pale
mist for air, and a single azure accent used sparingly for italics and labels.
Typefaces: Instrument Serif (display) with Inter Tight (text).

## Round three: restraint over effects
Guiding principles: a high-end site comes from visual consistency and art direction,
generous whitespace, purposeful imagery and copy, fast and smooth performance, restrained
motion, and a clear user experience. Flashy effects alone do not make a site feel high-end.

Changes made against that standard:
- Removed the preloader, custom cursor, magnetic buttons, outlined marquee and tilting preview
- Unpinned the studio statement; shortened the expanding-window pin
- Unified headline sizes into one fluid scale and section spacing into one rhythm
- Restricted the azure accent to labels and one hero word
- Made desktop navigation visible; standardised the call to action
- Moved the hero intro to CSS, deferred below-the-fold animation setup to idle time, and
  switched photos to next/image
- Fixed accessibility findings (headline text for screen readers, logo label, contrast)
