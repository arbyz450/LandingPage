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
