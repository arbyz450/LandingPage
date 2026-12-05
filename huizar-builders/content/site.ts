/**
 * All business details and copy for the Huizar Builders site live here.
 *
 * Anything left as an empty string or empty array is hidden on the site,
 * so nothing unverified is ever shown to a prospective client.
 * Replace every value marked TODO with real information before launch.
 *
 * Voice: Class A, headquarters, executive floor, tenant improvement. The word
 * "luxury" is left out on purpose: office buyers search for the vocabulary of
 * the work, and the high end is signalled through it. No superlatives, stats,
 * client names, awards or years in business appear anywhere until verified.
 */

// TODO: confirm the market. CITY goes in page titles (one city only, to keep
// titles under 60 characters); AREA goes in copy, descriptions and schema.
const CITY = "Los Angeles";
const AREA = "Los Angeles & Ventura County";

export const site = {
  name: "Huizar Builders",
  shortName: "Huizar",
  tagline: "Class A Office Buildings, Headquarters & Interiors",
  city: CITY,
  serviceArea: AREA,
  /** Counties or cities served, for search engines. TODO: confirm. */
  areas: ["Los Angeles County", "Ventura County"],
  /** TODO-CONFIRM: 3–5 office submarkets actually served, e.g. "Century City", "Westlake Village". Hidden while empty. */
  submarkets: [] as string[],

  // TODO: the live domain. NEXT_PUBLIC_SITE_URL overrides this in production.
  url: "https://www.huizarbuilders.com",

  // TODO: add real contact details. Empty values hide the matching links.
  phone: "", // e.g. "(805) 555-0123"
  email: "", // e.g. "projects@huizarbuilders.com"
  address: "", // e.g. "Thousand Oaks, California"

  // TODO: California CSLB license number and class. The site counts as
  // advertising, so the number must be shown before launch (footer, every page).
  licenseNumber: "",
  licenseClass: "", // e.g. "Class B, General Building"

  linkedin: "", // full URL
  instagram: "", // full URL

  /** The one call to action used across the site. */
  cta: "Discuss a Project",

  seo: {
    title: `Office Building Contractor in ${CITY} | Huizar Builders`,
    description: `General contractor for Class A office buildings, corporate headquarters, executive floors and office repositioning in ${AREA}.`,
  },
};

export const hero = {
  kicker: `General contractor · ${AREA}`,
  /** The H1, set as lines. Wrap a passage in *stars* to set it in italic. */
  lines: ["Office", "Buildings"],
  italicLine: "built to the standard of their address.",
  aside:
    "Class A office buildings, corporate headquarters and executive interiors, for owners who expect the finished building to match the drawings, detail for detail.",
  cta: "Discuss a Project",
  strip: "Ground-up · Headquarters · Interiors · Repositioning",
  /**
   * PLACEHOLDER: a licensed stock film (see content/credits.ts), shown as a
   * representative image until the firm's own footage replaces it. Swap the
   * files in public/ and update imageAlt; remove the credit entry when you do.
   */
  image: "/images/hero.jpg",
  /** A short silent film; plays on its own like a moving photograph. Shown once the file and imageAlt exist. */
  video: "/media/hero.mp4",
  imageAlt: "Glass high-rise against a deep blue evening sky, seen from below",
};

/** The firm in brief, under the hero. */
export const about = {
  label: "The firm",
  lines: ["Class A office,", "from core and shell", "*to the executive floor.*"],
  paragraphs: [
    `Huizar Builders is a general contractor focused on office buildings in ${AREA}. We take on new Class A and boutique office buildings and corporate headquarters, full-floor interiors and executive suites in Class A buildings, and the repositioning of existing buildings to compete for today’s tenants.`,
    // TODO-CONFIRM: the people who price a project stay with it through construction.
    "Our work is for building owners, developers and asset managers and the companies that occupy their best floors, alongside the architects, owner’s representatives and brokers who advise them. The people who price a project stay with it through construction.",
  ],
  image: "/images/studio.jpg",
  video: "/media/studio.mp4",
  // PLACEHOLDER stock film (content/credits.ts). Replace with the firm's own work.
  imageAlt: "Corner of a blue glass tower at dusk, seen from below",
  /** Shown under the picture. */
  photoCaption: "",
  drawing: "section" as const,
};

/**
 * Four commitments: how the firm works, never a track record.
 * TODO-CONFIRM: every line with Huizar Builders before launch.
 */
export const pledgesIntro = { title: "Four commitments" };
export const pledges = [
  { value: "Principal", label: "Involved in each project", body: "A principal of the firm is involved in each project, from the first budget to turnover." },
  { value: "Early", label: "Cost planning", body: "When we join during design, pricing begins with the first drawings and is updated at each milestone." },
  { value: "Line-item", label: "Budgets & reporting", body: "Costs, commitments and forecasts reported in writing. Open-book terms are set out in each contract." },
  { value: "Weekly", label: "Written reports", body: "Progress, schedule, cost and decisions due, in writing." },
];

export type Drawing = "elevation" | "plan" | "section";

export type Service = {
  slug: string;
  name: string;
  kicker: string;
  metaTitle: string;
  metaDescription: string;
  /** The keyword heading of the service page. */
  h1: string;
  summary: string;
  body: string[];
  scope: string[];
  faqs: { q: string; a: string }[];
  drawing: Drawing;
  /** Caption for the drawing shown until a real photograph is added. */
  caption: string;
  /** A real photograph of the firm's own work, with the owner's permission. */
  image: string;
  /** Describe literally what the photo shows. The photo stays hidden while this is empty. */
  imageAlt: string;
  /** A short silent film of the same work (public/media/*.mp4); plays on its own once it exists. */
  video?: string;
  photoCaption?: string;
  /** A second, smaller picture shown as an inset on the home page. */
  detailImage?: string;
  detailImageAlt?: string;
  /** Last real content change, for the sitemap. */
  updated: string;
};

export const expertiseIntro = {
  label: "What we build",
  lines: ["Five disciplines,", "*one standard.*"],
  // TODO-CONFIRM: principal-led team and open-book approach.
  body: "Each is delivered by the same principal-led team, with the same open-book approach to cost.",
};

export const services: Service[] = [
  {
    slug: "office-buildings",
    name: "Ground-Up Office Buildings",
    kicker: "New construction",
    metaTitle: `Office Building Construction, ${CITY} | Huizar Builders`,
    metaDescription: `Class A and boutique office building construction in ${AREA}, from core and shell to a finished lobby and tenant-ready floors.`,
    h1: "Class A Office Building Construction",
    summary: "New Class A and boutique office buildings, from site work and structure through curtain wall, building systems and a finished lobby.",
    body: [
      "A new office building is judged by its tenants long after it opens: the arrival sequence, the clarity of the floor plates, the reliability of the systems and the precision of the facade. In a market where occupiers favor the best buildings, those qualities shape how a building competes for tenants.",
      "When we are engaged during design, we work with the owner’s architect and engineers from schematic design, pricing structure, envelope and systems while the design can still change. Drawings are reviewed for constructability, and long-lead items such as curtain wall, elevators, switchgear and mechanical equipment are identified early and, with the owner’s approval, released on a schedule planned around the opening date.",
      "Whether the building is delivered as core and shell for a developer or as a build-to-suit for a single occupier, we review the base building with the design team against its future interiors: floor-to-floor heights, risers, power and structural capacity that tenants will need.",
      "On site, a principal of the firm stays involved throughout, and owners receive written reports on progress, schedule and cost against the budget.",
    ],
    scope: [
      "Site work, excavation and foundations",
      "Concrete and steel structure",
      "Curtain wall and building envelope",
      "Core and shell or build-to-suit delivery",
      "Mechanical, electrical, plumbing and life-safety systems",
      "Lobbies, amenity spaces and common areas",
      "Parking structures and site improvements",
      "Commissioning, closeout and turnover",
    ],
    faqs: [
      { q: "What is the difference between core and shell and build-to-suit?", a: "A core and shell project delivers the structure, envelope, building systems and common areas, and leaves the tenant floors to be finished later for each occupier. A build-to-suit is designed and finished for a known occupier from the start. The choice affects design, financing and schedule, and is best settled before design development." },
      { q: "Do you work with our architect and engineers?", a: "Yes. We work alongside the owner’s design team through design and construction, coordinating structure, envelope and systems so questions are resolved before they are built." },
      { q: "How do you manage the schedule to the opening date?", a: "By identifying long-lead items early, sequencing the work so the building is enclosed as soon as practical, and tracking the schedule in writing so risks are seen while there is still time to act. The overall duration depends on the building’s size, the site and permitting." },
      { q: "Can the base building be planned around future tenants?", a: "It should be. Floor-to-floor heights, structural capacity, risers, electrical service and mechanical systems all set limits on what tenants can build later. Reviewing them against the kinds of tenants the building is meant to attract is part of preconstruction." },
    ],
    drawing: "elevation",
    caption: "South elevation, ten-storey office building",
    // PLACEHOLDER stock media (content/credits.ts). Replace with the firm's own work.
    image: "/images/service-office-buildings.jpg",
    video: "/media/service-office-buildings.mp4",
    imageAlt: "Aerial view of a construction site with tower cranes, new buildings rising at dusk",
    detailImage: "/images/service-office-buildings-detail.jpg",
    detailImageAlt: "Mobile crane silhouetted against a clear dusk sky",
    updated: "2026-12-04",
  },
  {
    slug: "corporate-headquarters",
    name: "Corporate Headquarters",
    kicker: "Headquarters & executive floors",
    metaTitle: "Corporate Headquarters Construction | Huizar Builders",
    metaDescription: `Corporate headquarters construction in ${AREA}: new buildings, full-floor fit-outs, executive floors and boardrooms.`,
    h1: "Corporate Headquarters Construction",
    summary: "Headquarters buildings, full-floor fit-outs and executive floors for companies whose workplace has to represent them.",
    body: [
      "A headquarters is built for one occupant, and every decision reflects how that company works and how it wishes to be seen: by clients in the reception and boardroom, by candidates on their first visit, and by the people who spend their working days there.",
      "We work with leadership, the owner’s representative and the design team to test the brief against budget and schedule, with both tied to the move date. Executive floors, client areas and open workspace are built to the standard the design sets, and the details that matter most at this level, from architectural millwork and natural stone to frameless glass, are sampled or mocked up and approved before they are built.",
      "Technology, audiovisual, security and furniture vendors are coordinated inside the construction schedule, so infrastructure, installation and move-in happen in the right order.",
      "Confidentiality is part of how we work: we do not publish or discuss plans, client names or the timing of a move without the client’s permission. One point of contact for construction runs from preconstruction to turnover.",
    ],
    scope: [
      "New headquarters buildings and build-to-suits",
      "Full-floor and multi-floor headquarters fit-outs",
      "Executive floors, boardrooms and private offices",
      "Reception, client floors and hospitality areas",
      "Interconnecting stairs between floors",
      "Architectural millwork, stone and specialty glass",
      "Audiovisual, technology and security infrastructure",
      "Move-in planning, closeout and turnover",
    ],
    faqs: [
      { q: "Can our business keep running while the headquarters is built or renovated?", a: "Often it can, depending on the building and the scope. Phasing, site logistics and working hours are planned around the company’s operations, with noisy and disruptive work scheduled outside business hours where the building allows." },
      { q: "Who will we deal with during the project?", a: "A principal of the firm and a dedicated project lead are your points of contact from preconstruction to turnover, with written reporting throughout." },
      { q: "Do you coordinate furniture, technology and security vendors?", a: "Yes. The owner’s vendors are scheduled within the construction program, so cabling, installation, testing and move-in are sequenced together rather than left to the final weeks." },
      { q: "Can the executive floor be finished to a higher standard than the rest of the office?", a: "Yes, and it often is. Executive and client floors commonly carry upgraded finishes, greater acoustic separation and custom millwork. Planning those areas early means their lead times and costs can be scheduled alongside the rest of the project." },
    ],
    drawing: "section",
    caption: "Building section, headquarters over below-grade parking",
    // PLACEHOLDER stock media (content/credits.ts). Replace with the firm's own work.
    image: "/images/service-headquarters.jpg",
    video: "/media/service-headquarters.mp4",
    imageAlt: "Blue glass tower under a grey sky, seen from the street",
    detailImage: "/images/service-headquarters-detail.jpg",
    detailImageAlt: "Glass curtain walls of office buildings, lit from inside, rising into a blue evening sky",
    updated: "2026-12-04",
  },
  {
    slug: "office-interiors",
    name: "Office Interiors & Tenant Improvements",
    kicker: "Interiors",
    metaTitle: "Class A Office Tenant Improvements | Huizar Builders",
    metaDescription: `Full-floor interiors and tenant improvements in Class A office buildings across ${AREA}, planned around the lease date.`,
    h1: "Class A Office Interiors & Tenant Improvements",
    summary: "Full-floor build-outs, executive suites and client floors in Class A buildings, built to the detail of the design.",
    body: [
      "In a luxury office interior, quality is seen at arm’s length: the alignment of a ceiling, the joinery of a reception desk, the reveal where glass meets stone, the quiet of a boardroom with the door closed.",
      "We take on interiors for tenants, landlords and their designers in Class A buildings, working within the landlord’s work letter and building standards, coordinating with building management and planning the work around the dates the lease depends on.",
      "Long-lead finishes and equipment are identified at pricing and ordered early. Signature details, from a stone reception desk to an acoustic ceiling, are sampled or mocked up and approved before installation.",
      "California’s energy and accessibility requirements, including Title 24 lighting controls and the path-of-travel upgrades a tenant improvement can trigger, are reviewed with the design team during preconstruction, so their cost is in the budget early rather than found at plan check.",
    ],
    scope: [
      "Full-floor and multi-floor build-outs",
      "Executive suites, boardrooms and private offices",
      "Reception and client-facing areas",
      "Pantries, cafés and wellness rooms",
      "Architectural millwork, stone and frameless glass",
      "Lighting, acoustics and audiovisual integration",
      "Restacks, expansions and relocations within a building",
      "After-hours work in occupied buildings",
    ],
    faqs: [
      { q: "Can you work to our lease commencement date?", a: "The schedule is built backward from the date the space must be ready, with long-lead finishes and equipment ordered early. How much time a build-out needs depends on its size, the design and the building’s permitting, which is why the schedule is set during preconstruction." },
      { q: "How do you work in a building where other tenants are in occupation?", a: "Work is planned with building management and follows the building’s rules: freight elevator bookings, protected routes, after-hours scheduling for noisy work and advance notice to neighboring tenants." },
      { q: "Do you work with our interior designer?", a: "Yes. We build to the designer’s documents and work with them on samples, mock-ups and details before installation, so questions about the design are settled before it is built." },
      { q: "What is a landlord work letter, and why does it matter to the contractor?", a: "The work letter is usually an exhibit to the lease that sets out who builds what, the improvement allowance, and the building’s standards and approval process. Reviewing it before pricing, alongside the tenant’s broker or attorney, shows what the building will require of the contractor and how the allowance is meant to be applied." },
    ],
    drawing: "plan",
    caption: "Typical floor plate, executive suite and open office around the core",
    // PLACEHOLDER stock media (content/credits.ts). Replace with the firm's own work.
    image: "/images/service-interiors.jpg",
    imageAlt: "Contemporary foyer with a glass-balustraded staircase, pale stone columns and a curved, softly lit ceiling",
    detailImage: "/images/service-interiors-detail.jpg",
    detailImageAlt: "Glass atrium roof on a steel frame, seen from below",
    updated: "2026-12-04",
  },
  {
    slug: "office-renovation",
    name: "Office Renovation & Repositioning",
    kicker: "For building owners",
    metaTitle: "Office Building Renovation & Repositioning | Huizar Builders",
    metaDescription: `Office renovation and repositioning in ${AREA}: lobbies, amenity floors, spec suites and building systems, phased around tenants.`,
    h1: "Office Building Renovation & Repositioning",
    summary: "Lobbies, amenity floors, spec suites and building systems renewed to bring an existing office building to the standard tenants now expect.",
    body: [
      "Not every office building that tenants want is new. Repositioning an existing property updates what tenants see and use every day, without starting again from the ground.",
      "We work with owners, asset managers and their designers on the elements tenants notice first: the arrival and lobby, amenity floors and tenant lounges, restrooms and common corridors, and move-in-ready spec suites that let leasing teams show finished space.",
      "Behind the finishes, older buildings often need their mechanical, electrical and life-safety systems brought up to date, along with accessibility and energy upgrades. Existing conditions are surveyed and documented before pricing, so that as much as possible is found on paper rather than on site, and conditions that could not be seen are handled through an agreed change process.",
      "Because the building stays in operation, the work is phased: noisy work after hours, protected routes for tenants and visitors, and a clear notice process through building management.",
    ],
    scope: [
      "Lobby, entrance and arrival renovations",
      "Amenity floors, tenant lounges and fitness areas",
      "Spec suites, move-in ready for leasing",
      "Restroom, corridor and common-area upgrades",
      "Mechanical, electrical and life-safety system upgrades",
      "Facade, storefront and envelope renewal",
      "Accessibility and energy code upgrades",
      "Phased work in occupied buildings",
    ],
    faqs: [
      { q: "How is a lobby renovated while the building stays open?", a: "Usually in phases, with a temporary entrance or protected route kept open, disruptive work done after hours, and visitors separated from the work by barriers and protected routes. The phasing plan is agreed with building management before work starts." },
      { q: "How do you handle unknown existing conditions?", a: "Existing conditions are surveyed and documented before construction, with selective investigation during preconstruction where the record drawings are incomplete, so more issues are priced and planned before work starts. Conditions that could not be seen in advance are handled through an agreed change process." },
      { q: "Can you help us decide which improvements to make?", a: "Yes. During preconstruction, options are priced side by side, so owners and asset managers can weigh each improvement against budget and leasing goals before committing." },
      { q: "What is a spec suite?", a: "A spec suite is a pre-designed, move-in-ready office space that a landlord builds before a tenant is signed, so prospective tenants can see finished space and occupy it sooner. Spec suites are usually built to a consistent standard across a building, so they can be priced and delivered efficiently." },
    ],
    drawing: "section",
    caption: "Section through an existing building, renovation scope",
    // PLACEHOLDER stock media (content/credits.ts). Replace with the firm's own work.
    image: "/images/service-repositioning.jpg",
    video: "/media/service-repositioning.mp4",
    imageAlt: "Dark glass tower under an overcast sky, seen from below",
    updated: "2026-12-04",
  },
  {
    slug: "preconstruction",
    name: "Preconstruction",
    kicker: "Before construction",
    metaTitle: "Office Preconstruction Services | Huizar Builders",
    metaDescription: `Office preconstruction services in ${AREA}: budgets, constructability reviews, schedules and procurement, before construction begins.`,
    h1: "Office Preconstruction Services",
    summary: "Budgets, constructability reviews, schedules and procurement plans that set out cost, scope and timing before construction begins.",
    body: [
      "The decisions that most affect cost and schedule are made before construction begins. That is when a general contractor’s input is most useful to an office project, because changes cost least while the design is still on paper.",
      "We prepare budgets from the earliest drawings we receive and update them at each design milestone, so the owner can see what the current design is expected to cost and why. Options are priced side by side, so any saving can be weighed against its effect on the finished building.",
      "Drawings are reviewed for constructability and coordination between trades. The schedule, phasing and site logistics are planned, along with any requirements for work in an occupied building, and long-lead items are identified and, where the owner agrees, released early.",
      "The aim is for construction to begin with a budget the owner understands, a schedule built from quoted lead times and a design checked against both.",
    ],
    scope: [
      "Conceptual and detailed budgets",
      "Cost updates at each design milestone",
      "Constructability and coordination reviews",
      "Pricing of design options and test fits",
      "Master schedules, phasing and logistics",
      "Long-lead procurement planning",
      "Landlord work letter and building-standard review",
      "Permit and plan-check coordination",
    ],
    faqs: [
      { q: "What does preconstruction include?", a: "Budgeting, constructability review, scheduling, phasing and logistics planning, and procurement planning, carried out alongside the design team while the drawings are developed." },
      { q: "Can preconstruction be engaged on its own?", a: "Preconstruction can be engaged as a separate phase under its own agreement. Terms are discussed at the first meeting." },
      { q: "How accurate is an early budget?", a: "Accuracy improves as the design develops. An early budget states its assumptions and allowances clearly and is updated at each design milestone, as those assumptions are replaced by decisions." },
      { q: "Can you price a test fit before we sign a lease?", a: "A test fit can be priced at a conceptual level, so a company can compare buildings or floors on construction cost as well as rent. The estimate is refined as the design develops." },
    ],
    drawing: "plan",
    caption: "Plan review, typical office floor",
    // PLACEHOLDER stock media (content/credits.ts). Replace with the firm's own work.
    image: "/images/service-preconstruction.jpg",
    video: "/media/service-preconstruction.mp4",
    imageAlt: "A hand pointing to a floor plan on a set of architectural drawings",
    updated: "2026-12-04",
  },
];

export const servicesHub: {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  image: string;
  /** Optional silent loop for the hub's hero; image is its first frame. */
  video?: string;
  imageAlt: string;
  body: string;
} = {
  metaTitle: `Office Construction Services, ${CITY} | Huizar Builders`,
  metaDescription: `Ground-up office buildings, corporate headquarters, Class A interiors, repositioning and preconstruction in ${AREA}.`,
  kicker: "What we build",
  title: "Office construction services",
  // PLACEHOLDER stock photograph (content/credits.ts).
  image: "/images/services.jpg",
  imageAlt: "Downtown Los Angeles office towers seen from below against a blue sky with thin cloud",
  body: `Five ways we serve the owners, developers and occupiers of office buildings across ${AREA}. Each page sets out the scope of the work and how it is delivered.`,
};

/**
 * Who the work is for. Shown in place of completed projects until real,
 * permitted projects exist. TODO-CONFIRM: how each audience is served.
 */
export const audiencesIntro = {
  label: "Who we serve",
  lines: ["Who we", "*build for*"],
  body: "Owners, occupiers and the advisers who guide them. Selected work is shared privately, on request.",
};
// Pictures are PLACEHOLDER stock photographs (content/credits.ts) at /images/audience-{key}.jpg.
export const audiences: { key: string; label: string; title: string; text: string; drawing: Drawing; href: string; linkLabel: string; image?: string; video?: string; imageAlt?: string }[] = [
  {
    key: "owners",
    image: "/images/audience-owners.jpg",
    imageAlt: "New glass tower on a river waterfront, with tower cranes and a building under construction beside it",
    label: "Owners & developers",
    title: "New Class A buildings",
    text: "Ground-up office buildings delivered as core and shell or build-to-suit, priced from the first drawings and planned around the tenants they are meant to attract.",
    drawing: "elevation",
    href: "/services/office-buildings",
    linkLabel: "Ground-up office buildings",
  },
  {
    key: "occupiers",
    image: "/images/audience-occupiers.jpg",
    imageAlt: "Two glass office towers at blue hour, lit from inside, seen from below",
    label: "Corporate occupiers",
    title: "Headquarters & executive floors",
    text: "Headquarters, executive floors and full-floor build-outs, planned around the lease and the move date, with the client floor finished to the standard of the company.",
    drawing: "section",
    href: "/services/corporate-headquarters",
    linkLabel: "Corporate headquarters",
  },
  {
    key: "asset-managers",
    image: "/images/audience-asset-managers.jpg",
    imageAlt: "Glass skywalk between two glass office towers, seen from below against a clear, pale blue sky",
    label: "Asset & property managers",
    title: "Repositioned buildings",
    text: "Lobbies, amenity floors, spec suites and systems upgrades that raise an existing building’s standing, phased so tenants and visitors are kept clear of the work.",
    drawing: "elevation",
    href: "/services/office-renovation",
    linkLabel: "Renovation & repositioning",
  },
  {
    key: "advisers",
    image: "/images/audience-advisers.jpg",
    imageAlt: "Steel cables fanning down from a truss against a deep blue sky",
    label: "Architects & owner’s reps",
    title: "A builder at the table early",
    text: "Budgets, constructability reviews and test-fit pricing while the design can still change, then built as drawn, with samples and mock-ups approved before installation.",
    drawing: "plan",
    href: "/services/preconstruction",
    linkLabel: "Preconstruction",
  },
];

/**
 * Completed projects. Only real projects, with the owner's permission.
 * Write them as a monograph caption; "Confidential" clients are fine.
 * While empty, the site shows who the firm builds for instead.
 */
export const projects: {
  name: string;
  type: string;
  /** "Century City" — shown after the type: "Headquarters · Century City". */
  location?: string;
  details: string;
  image: string;
  /** Optional silent loop; image is its first frame. */
  video?: string;
  imageAlt: string;
}[] = [
  // { name: "Confidential law firm", type: "Headquarters", details: "Century City · 32,000 sq ft · 2 floors · Occupied, after-hours", image: "/images/project-1.jpg", imageAlt: "Reception with a stone desk and oak slat ceiling" },
];

/** PLACEHOLDER stock film behind the process section (content/credits.ts). */
export const processMedia = {
  image: "/images/process.jpg",
  video: "/media/process.mp4",
  imageAlt: "Tower crane against an overcast sky beside a building under construction",
};

export const processIntro = {
  label: "How we work",
  lines: ["From the first budget", "*to the last key.*"],
  // TODO-CONFIRM: five stages with sign-off.
  body: "Five defined stages, each with its own deliverables and sign-off. They overlap, as they do on any well-run project, but none is skipped.",
};

/** TODO-CONFIRM: each step with Huizar Builders. */
export const process = [
  { step: "01", title: "Project Review", body: "A walk of the site or space, the brief, the schedule and the budget, so the work starts from facts." },
  { step: "02", title: "Preconstruction", body: "Budgets updated with each design phase, constructability review, phasing and a master schedule." },
  { step: "03", title: "Permits & Buyout", body: "Plan check supported, trade partners selected, long-lead stone, glass, millwork and equipment released early." },
  { step: "04", title: "Construction", body: "A principal involved throughout, supervision on site, building rules observed and written reports each week." },
  { step: "05", title: "Closeout & Turnover", body: "Punch list, systems start-up and commissioning support, record drawings, manuals and warranty documents, handed over at turnover." },
];

/** TODO-CONFIRM: implies the firm limits how many projects it takes on. */
export const statement = {
  lines: ["We take on only", "the work we can give", "*our full attention.*"],
  attribution: "Huizar Builders",
};

/** PLACEHOLDER stock photograph beside the questions (content/credits.ts). */
export const faqMedia = {
  image: "/images/faq.jpg",
  imageAlt: "Two glass office facades converging toward the sky",
};

export const faqTitle = ["Questions owners ask", "*about office building construction*"];

/**
 * Common questions. Answers describe the firm's process in general terms.
 * TODO-CONFIRM: review each answer with Huizar Builders before launch.
 * Each question appears on one page only.
 */
export const faqs = [
  { q: "What kinds of office projects does Huizar Builders take on?", a: "Ground-up Class A and boutique office buildings, corporate headquarters and executive floors, office interiors and tenant improvements, and the renovation and repositioning of existing office buildings. Preconstruction can also be engaged on its own." },
  { q: "Who is Huizar Builders for?", a: "Building owners, developers and asset managers; companies building or fitting out their own workplace; and the architects, interior designers, owner’s representatives and brokers who advise them." },
  { q: "Why involve a general contractor before the design is finished?", a: "A contractor involved during design can price the drawings while they can still change, flag long-lead items and test the schedule. That helps keep the design, the budget and the opening date aligned, rather than reconciled after bids come in." },
  { q: "Do you work in occupied buildings?", a: "Yes, with planning. Work in an occupied building is coordinated with building management and follows the building’s rules: after-hours scheduling for noisy work, protected routes for materials and advance notice to neighboring tenants." },
  { q: "How are costs reported?", a: "Budgets are prepared line by line and shared with the owner, with open-book terms set out in each contract. Costs, commitments and forecasts are reported in writing at regular intervals, so changes can be seen and decided before they are built." },
  { q: "How long does an office project take?", a: "It depends on the scope, the building, how complete the design is, permitting, and the lead times of key materials and equipment. A detailed schedule is prepared during preconstruction and updated throughout construction." },
  // TODO-CONFIRM: does the firm have a minimum project size? If it does, state it here and make it the lowest inquiry budget band.
  { q: "Is there a minimum project size?", a: "Our practice is focused on Class A and premium office work. Tell us about the project, and if it falls outside that focus we will say so plainly at the first conversation." },
  { q: "Where do you work?", a: `We work in ${AREA}${site.submarkets.length ? `, including ${site.submarkets.join(", ")}` : ""}. Projects further afield are considered individually.` },
];

/** Client testimonials. Only real quotes, used with permission. Hidden while empty. */
export const testimonials: { quote: string; author: string; context: string }[] = [];

/** Publications, awards or memberships (BOMA, NAIOP, CoreNet) only if real. Hidden while empty. */
export const recognition: string[] = [];

export const inquiry = {
  label: "Start a conversation",
  lines: ["Discuss", "*a project.*"],
  // TODO-CONFIRM: a principal reviews every inquiry personally.
  body: "Tell us about the building, the floors and the schedule. A principal of the firm reviews every inquiry and will respond personally.",
  note: "Every inquiry is held in confidence.",
  thanks: "Your inquiry has reached us. A principal of Huizar Builders will be in touch personally to arrange a conversation.",
  cta: "Send Inquiry",
  roles: [
    "Owner or developer",
    "Corporate occupier",
    "Asset or property manager",
    "Architect or interior designer",
    "Owner’s representative or project manager",
    "Tenant-rep or leasing broker",
    "Other",
  ],
  projectTypes: [...services.map((s) => s.name), "Other or not yet defined"],
  sizes: ["Under 10,000 sq ft", "10,000 – 25,000 sq ft", "25,000 – 75,000 sq ft", "75,000 – 150,000 sq ft", "Over 150,000 sq ft", "Not yet defined"],
  // TODO-CONFIRM: bands for the work he really takes on (the first band starts at zero, so no minimum is implied); drop the top band if it exceeds bonding capacity.
  budgets: ["Under $1M", "$1M – $3M", "$3M – $10M", "$10M – $25M", "Over $25M", "Prefer to discuss"],
  timelines: ["Within 3 months", "3 – 6 months", "6 – 12 months", "12 months or more", "Feasibility or budgeting only"],
};

export const footerLine = ["Begin with", "*the drawings.*"];
