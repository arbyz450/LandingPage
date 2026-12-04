/**
 * All business details and copy for the Huizar Builders site live here.
 *
 * Anything left as an empty string or empty array is hidden on the site,
 * so nothing unverified is ever shown to a prospective client.
 * Replace every value marked TODO with real information before launch.
 */

// TODO: confirm the service area. Used in copy, structured data and titles.
const AREA = "Los Angeles & Ventura County";

export const site = {
  name: "Huizar Builders",
  shortName: "Huizar",
  tagline: "Office Building Construction",
  serviceArea: AREA,
  /** Counties or cities served, for search engines. TODO: confirm. */
  areas: ["Los Angeles County", "Ventura County"],

  // TODO: the live domain. NEXT_PUBLIC_SITE_URL overrides this in production.
  url: "https://www.huizarbuilders.com",

  // TODO: add real contact details. Empty values hide the matching links.
  phone: "", // e.g. "(805) 555-0123"
  email: "", // e.g. "projects@huizarbuilders.com"
  address: "", // e.g. "Thousand Oaks, California"

  // TODO: California CSLB license number. Required on advertising; shown in the footer.
  licenseNumber: "",

  linkedin: "", // full URL
  instagram: "", // full URL

  /** The one call to action used across the site. */
  cta: "Discuss a Project",

  seo: {
    title: "Office Building Contractor in Los Angeles | Huizar Builders",
    description:
      "Huizar Builders builds Class A office buildings, corporate headquarters and premium office interiors across Los Angeles and Ventura County.",
    keywords: [
      "office building construction",
      "commercial general contractor",
      "Class A office construction",
      "corporate headquarters construction",
      "office tenant improvements",
      "office interior construction",
      "office building renovation",
      "preconstruction services",
      "Los Angeles general contractor",
      "Ventura County commercial contractor",
    ],
  },
};

export const hero = {
  kicker: "What we build",
  titleLine1: "Office",
  titleLine2: "Buildings",
  italicLine: "of lasting distinction.",
  aside:
    "Class A office buildings, corporate headquarters and executive interiors for owners who expect the finished building to match the drawings, detail for detail.",
  cta: "Discuss a Project",
  strip: "Ground-up · Headquarters · Interiors",
};

export const intro = {
  title: "Office Building Construction",
  paragraphs: [
    "Huizar Builders is a general contractor for office buildings. We build new Class A office space, owner-occupied headquarters and premium interiors, and we reposition existing buildings for the tenants of today.",
    "We take on a limited number of projects at a time, so a principal of the firm stays involved from preconstruction to turnover. Budgets are open-book, reporting is regular and in writing, and the team that prices your building is the team that builds it.",
  ],
};

export const studio = {
  kicker: "The firm",
  title: "A builder for buildings that represent a company.",
  body: [
    "A headquarters or a Class A office building is a statement about the people who own and occupy it. It has to perform as an asset and read, to every visitor, as considered and well made.",
    "We work with owners, developers and their design teams from the earliest feasibility studies, pricing the design while it can still change and planning the structure, envelope and systems in detail before work begins on site.",
  ],
};

/**
 * "By the numbers": each figure describes how the firm works, not a track record.
 * TODO: confirm every line with Huizar Builders before launch.
 */
export const pledges = [
  { value: "1", label: "Principal on every project", body: "Involved from preconstruction through turnover." },
  { value: "100%", label: "Open-book budgets", body: "Line-item costs, visible at every stage." },
  { value: "Weekly", label: "Written reports", body: "Progress, schedule and cost, in writing." },
  { value: "5", label: "Defined stages", body: "Each signed off before the next begins." },
];

export type Service = {
  slug: string;
  name: string;
  kicker: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  body: string[];
  scope: string[];
  faqs: { q: string; a: string }[];
  drawing: "elevation" | "plan" | "section";
  image: string;
  imageAlt: string;
  caption: string;
};

export const expertiseIntro = {
  kicker: "What we build",
  title: "Office buildings, from foundation to the executive floor.",
  body: "Five disciplines, one standard. Each is delivered by the same principal-led team, with the same open-book approach to cost.",
};

export const services: Service[] = [
  {
    slug: "office-building-construction",
    name: "Ground-Up Office Buildings",
    kicker: "New construction",
    metaTitle: "Office Building Construction in Los Angeles | Huizar Builders",
    metaDescription: "Ground-up Class A office building construction for owners and developers in Los Angeles and Ventura County. Preconstruction through turnover.",
    h1: "Office Building Construction",
    summary: "New Class A and boutique office buildings, delivered from site work and structure through envelope, systems and finished lobby.",
    body: [
      "A new office building is judged by its tenants long after the ribbon is cut: the quality of the lobby, the clarity of the floor plates, the reliability of the systems and the precision of the facade.",
      "We join the project during design, so structure, curtain wall, mechanical systems and finishes are priced and coordinated before they are built. Long-lead items are identified early and procured on a schedule that protects the opening date.",
      "On site, a principal of the firm remains involved throughout, and owners receive regular written reports on progress, schedule and cost against the budget.",
    ],
    scope: ["Site work, excavation and foundations", "Concrete and steel structure", "Curtain wall and building envelope", "Mechanical, electrical and plumbing systems", "Lobbies and common areas", "Parking structures and site improvements", "Commissioning and turnover"],
    faqs: [
      { q: "When should a contractor join an office building project?", a: "As early as possible, ideally during schematic design. Early involvement allows the design to be priced and refined while changes are still inexpensive, and long-lead items to be planned before they affect the schedule." },
      { q: "Do you work with the owner's architect and engineers?", a: "Yes. We work alongside the owner's design team throughout design and construction, coordinating structure, envelope and systems so the building is built as drawn." },
      { q: "How is the construction budget managed?", a: "Budgets are open-book and line-item. Owners can see what each part of the building costs and how decisions affect the total, at every stage." },
    ],
    drawing: "elevation",
    image: "/images/service-office-buildings.jpg",
    imageAlt: "A new office building completed by Huizar Builders",
    caption: "South elevation, ten-storey office building",
  },
  {
    slug: "corporate-headquarters-construction",
    name: "Corporate Headquarters",
    kicker: "Owner-occupied",
    metaTitle: "Corporate Headquarters Construction | Huizar Builders",
    metaDescription: "Corporate headquarters construction in Los Angeles and Ventura County: new buildings and full-building fit-outs for owner-occupiers.",
    h1: "Corporate Headquarters Construction",
    summary: "Headquarters buildings and full-building fit-outs for companies that want their workplace to represent them.",
    body: [
      "A headquarters is built for one occupant, and every decision reflects how that company works and how it wishes to be seen.",
      "We help leadership and their design team translate the brief into a buildable plan, then manage the work so the building opens on the agreed date, with the executive floors, client areas and workspaces finished to the same standard.",
      "Confidentiality, security on site and a single point of accountability are part of how we work.",
    ],
    scope: ["New headquarters buildings", "Full-building fit-outs", "Executive floors and boardrooms", "Client and hospitality areas", "Technology and audiovisual infrastructure", "Security and access control coordination", "Move-in planning and turnover"],
    faqs: [
      { q: "Can you build a headquarters while our company stays in operation?", a: "Yes. Phasing, site logistics and working hours are planned around your operations so the business can continue while construction proceeds." },
      { q: "Who will we deal with during the project?", a: "A principal of the firm and a dedicated project lead remain your points of contact from preconstruction to turnover." },
      { q: "Do you coordinate furniture, technology and security vendors?", a: "Yes. We coordinate the owner's vendors within the construction schedule so infrastructure, installation and move-in are sequenced together." },
    ],
    drawing: "section",
    image: "/images/service-headquarters.jpg",
    imageAlt: "A corporate headquarters lobby built by Huizar Builders",
    caption: "Building section, headquarters with below-grade parking",
  },
  {
    slug: "office-interiors-tenant-improvements",
    name: "Office Interiors & Tenant Improvements",
    kicker: "Interiors",
    metaTitle: "Office Tenant Improvement Contractor | Huizar Builders",
    metaDescription: "Premium office interiors and tenant improvements in Los Angeles and Ventura County, from executive suites to full-floor build-outs.",
    h1: "Office Interiors & Tenant Improvements",
    summary: "Executive suites, full-floor build-outs and premium tenant improvements, finished with the care of a private commission.",
    body: [
      "In an office interior, quality is seen at arm's length: the alignment of a ceiling, the joinery of a reception desk, the quiet of a boardroom.",
      "We build premium interiors for tenants, landlords and their designers, coordinating with building management, protecting occupied floors and keeping the work on the schedule the lease depends on.",
      "Every detail is reviewed before installation, and the space is handed over complete, documented and ready to occupy.",
    ],
    scope: ["Full-floor and multi-floor build-outs", "Executive suites and boardrooms", "Reception and client areas", "Architectural millwork and specialty finishes", "Lighting, acoustics and audiovisual", "Building standard and spec suites", "Work in occupied buildings"],
    faqs: [
      { q: "Do you work in occupied office buildings?", a: "Yes. Work is planned with building management, with protection, access and noisy work scheduled to respect tenants and building rules." },
      { q: "Can you work to a lease commencement date?", a: "Yes. The schedule is built around the date the space must be ready, with long-lead finishes and equipment ordered early." },
      { q: "Do you work with the tenant's interior designer?", a: "Yes. We build to the designer's documents and work with them on samples, mock-ups and details before installation." },
    ],
    drawing: "plan",
    image: "/images/service-interiors.jpg",
    imageAlt: "An executive office interior built by Huizar Builders",
    caption: "Typical floor plate, open office around a central core",
  },
  {
    slug: "office-renovation-repositioning",
    name: "Office Renovation & Repositioning",
    kicker: "Renovation",
    metaTitle: "Office Building Renovation & Repositioning | Huizar Builders",
    metaDescription: "Office building renovation and repositioning in Los Angeles and Ventura County: lobbies, amenities, systems and facades for owners.",
    h1: "Office Building Renovation & Repositioning",
    summary: "Lobbies, amenities, systems and facades renewed to bring existing office buildings to today's standard.",
    body: [
      "Many of the most valuable office buildings are not new. Repositioning an existing building can raise its standing with tenants without the time and cost of starting again.",
      "We renovate lobbies and common areas, add amenities, upgrade building systems and renew facades, phasing the work so tenants remain in occupation and the building continues to operate.",
      "Before work begins, existing conditions are surveyed and documented, so surprises are found on paper rather than on site.",
    ],
    scope: ["Lobby and entrance renovations", "Amenity floors and tenant lounges", "Restroom and common-area upgrades", "Mechanical and electrical system upgrades", "Facade and envelope renewal", "Accessibility and code upgrades", "Phased work in occupied buildings"],
    faqs: [
      { q: "Can a renovation proceed while tenants remain in the building?", a: "Yes. The work is phased, with protection and scheduling planned so tenants and building operations are disrupted as little as possible." },
      { q: "How do you handle unknown existing conditions?", a: "We survey and document existing conditions before construction, and include investigation in preconstruction so issues are priced and planned early." },
      { q: "Do you help evaluate which improvements to make?", a: "Yes. During preconstruction we price options so owners can compare scope against budget before committing." },
    ],
    drawing: "section",
    image: "/images/service-repositioning.jpg",
    imageAlt: "A renovated office lobby by Huizar Builders",
    caption: "Section through an existing building, renovation scope",
  },
  {
    slug: "preconstruction-services",
    name: "Preconstruction",
    kicker: "Before construction",
    metaTitle: "Preconstruction Services for Office Projects | Huizar Builders",
    metaDescription: "Preconstruction for office projects in Los Angeles and Ventura County: budgets, constructability review, scheduling and procurement planning.",
    h1: "Preconstruction Services",
    summary: "Budgets, constructability reviews, schedules and procurement plans that settle the hardest questions before ground is broken.",
    body: [
      "The decisions that most affect cost and schedule are made before construction begins. Preconstruction is where a builder adds the most value.",
      "We prepare and update budgets as the design develops, review drawings for constructability, plan logistics and sequencing, and identify long-lead materials and equipment.",
      "Owners begin construction with a budget they understand, a schedule they can rely on and a design that has been tested against both.",
    ],
    scope: ["Conceptual and detailed budgets", "Design-phase cost updates", "Constructability reviews", "Value analysis of options", "Master schedules and phasing", "Long-lead procurement planning", "Site logistics planning"],
    faqs: [
      { q: "What does preconstruction include?", a: "Budgeting, constructability review, scheduling, logistics planning and procurement planning, carried out while the design is developed." },
      { q: "Can we engage you for preconstruction only?", a: "Preconstruction can be engaged as its own phase. Terms are discussed at the first conversation." },
      { q: "How accurate is an early budget?", a: "Accuracy improves as the design develops. Early budgets set out their assumptions clearly and are updated at each design milestone." },
    ],
    drawing: "plan",
    image: "/images/service-preconstruction.jpg",
    imageAlt: "Construction drawings under review at Huizar Builders",
    caption: "Plan review, typical office floor",
  },
];

/**
 * Completed projects. Only real projects, with the owner's permission.
 * While empty, the site shows the kinds of building the firm takes on instead.
 */
export const projects: { name: string; type: string; details: string; image: string; imageAlt: string }[] = [
  // { name: "Corporate Headquarters", type: "Ground-up", details: "Westlake Village · 120,000 sq ft", image: "/images/project-1.jpg", imageAlt: "..." },
];

export const processIntro = {
  kicker: "How we work",
  title: "From the first budget to the last key.",
  body: "Five defined stages, each with its own deliverables and sign-off. They overlap, as they do on any well-run project, but none is skipped.",
};

export const process = [
  { step: "01", title: "Feasibility", body: "Site, zoning, program and a realistic budget range, so design starts from facts." },
  { step: "02", title: "Preconstruction", body: "Detailed budgets, constructability review, schedule and procurement planning." },
  { step: "03", title: "Permitting & Buyout", body: "Permits secured, trade partners selected and long-lead items ordered." },
  { step: "04", title: "Construction", body: "A principal involved throughout, a dedicated superintendent on site and regular written reports." },
  { step: "05", title: "Turnover", body: "Commissioning, documentation, training and warranty service after occupancy." },
];

export const statement = {
  kicker: "Our position",
  quote: "We build a small number of office buildings each year, and we put our name on every one of them.",
  attribution: "Huizar Builders",
};

export const faqTitle = "Frequently asked questions about office building construction";

/**
 * Common questions. Answers describe the firm's process in general terms.
 * TODO: review each answer with Huizar Builders before launch.
 */
export const faqs = [
  { q: "What kinds of office projects do you take on?", a: "New office buildings, corporate headquarters, premium office interiors and tenant improvements, and the renovation and repositioning of existing office buildings." },
  { q: "Who are your clients?", a: "Building owners, developers and companies building or fitting out their own workplace, together with their architects, engineers and project managers." },
  { q: "When should we bring a contractor onto the project?", a: "During design, ideally before the drawings are complete. Pricing the design while it can still change keeps the design and the budget aligned." },
  { q: "How are budgets and costs reported?", a: "Budgets are open-book and line-item. Costs, commitments and forecasts are reported in writing at regular intervals throughout the project." },
  { q: "How long does an office project take?", a: "It depends on the size of the building, the site, the design and permitting. A detailed schedule is prepared during preconstruction and updated throughout construction." },
  { q: "Where do you work?", a: `We build across ${AREA}. Projects further afield are considered individually.` },
];

/** Client testimonials. Only real quotes, used with permission. Hidden while empty. */
export const testimonials: { quote: string; author: string; context: string }[] = [];

/** Publications, awards or memberships. Hidden while empty. */
export const recognition: string[] = [];

export const inquiry = {
  kicker: "Start a conversation",
  title: "Discuss a project.",
  body: "Tell us about the building, the site and the timing. A principal reviews every inquiry and will respond personally to arrange an initial meeting.",
  note: "Every inquiry is held in confidence.",
  thanks: "Your inquiry has reached us. A principal of Huizar Builders will be in touch personally to arrange a conversation.",
  cta: "Submit Inquiry",
  roles: ["Owner", "Developer", "Corporate real estate", "Architect or designer", "Project or development manager", "Broker", "Other"],
  projectTypes: [...services.map((s) => s.name), "Other"],
  sizes: ["Under 25,000 sq ft", "25,000 – 75,000 sq ft", "75,000 – 150,000 sq ft", "Over 150,000 sq ft", "Not yet defined"],
  budgets: ["$2M – $5M", "$5M – $15M", "$15M – $50M", "Over $50M", "Prefer to discuss"],
  timelines: ["Within 6 months", "6 – 12 months", "12 – 24 months", "Exploring feasibility"],
};

export const footerLine = "Build an address that lasts.";
