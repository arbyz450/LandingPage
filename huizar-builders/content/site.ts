/**
 * All business details for the Huizar Builders site live here.
 *
 * Anything left as an empty string or empty array is hidden on the site,
 * so nothing unverified is ever shown to a prospective client.
 * Replace every value marked TODO with real information before launch.
 */

export const site = {
  name: "Huizar Builders",
  shortName: "Huizar",
  tagline: "Custom Homes & Estate Construction",

  // TODO: confirm the service area.
  serviceArea: "Los Angeles & Ventura County",

  // TODO: add real contact details. Empty values hide the matching links.
  phone: "", // e.g. "(805) 555-0123"
  email: "", // e.g. "office@huizarbuilders.com"
  address: "", // e.g. "Thousand Oaks, California"

  // TODO: California CSLB license number. Shown in the footer when set.
  licenseNumber: "",

  instagram: "", // full URL
  houzz: "", // full URL

  seo: {
    title: "Huizar Builders | Luxury Custom Home Builder",
    description:
      "Huizar Builders designs and builds custom estates, hillside homes and whole-home renovations for discerning homeowners. Request a private consultation.",
  },
};

/** Headline numbers. TODO: replace with real figures, or leave the array empty to hide the band. */
export const stats: { value: string; label: string }[] = [
  // { value: "25+", label: "Years building" },
  // { value: "120", label: "Homes completed" },
  // { value: "$250M", label: "In construction delivered" },
];

/**
 * "By the numbers": each figure describes how the firm works, not a track record.
 * TODO: confirm every line with Huizar Builders before launch.
 */
export const pledges = [
  { value: "1", label: "Principal on every project", body: "From the first site walk to the final key." },
  { value: "100%", label: "Open-book budgets", body: "Line-item pricing at every stage." },
  { value: "Weekly", label: "Written progress reports", body: "Photographs, schedule and costs to date." },
  { value: "5", label: "Defined stages", body: "Each with its own sign-off before the next begins." },
];

/** Short commitments shown when no stats are set. Edit freely. */
export const commitments = [
  { title: "Owner-led", body: "A Huizar principal on every project, from first walk to final key." },
  { title: "Open-book", body: "Line-item budgets and transparent pricing at every stage." },
  { title: "One point of contact", body: "A dedicated project lead and weekly written progress reports." },
  { title: "Built to last", body: "Structural, waterproofing and finish standards above code." },
];

/**
 * Portfolio. Put photos in /public/images/ and reference them as "/images/name.jpg".
 * TODO: replace these placeholder entries with real completed projects.
 */
export const residences = [
  {
    name: "Residence One",
    category: "New Home",
    location: "Hillside Estate",
    details: "6,800 sq ft · Ground-up construction",
    image: "/images/residence-1.jpg",
  },
  {
    name: "Residence Two",
    category: "New Home",
    location: "Coastal Modern",
    details: "5,200 sq ft · Design-build",
    image: "/images/residence-2.jpg",
  },
  {
    name: "Residence Three",
    category: "Estate",
    location: "Equestrian Ranch",
    details: "9,400 sq ft · Main house & guest house",
    image: "/images/residence-3.jpg",
  },
  {
    name: "Residence Four",
    category: "Renovation",
    location: "Whole-Home Renovation",
    details: "4,600 sq ft · Structural remodel & addition",
    image: "/images/residence-4.jpg",
  },
];

/** The three disciplines given a full editorial feature. */
export const expertise = [
  {
    id: "estates",
    kicker: "Ground-up",
    title: "Custom Estates",
    body: "A custom estate is thousands of decisions made in the right order. We join your architect early, price the design while it can still change, and then build exactly what was drawn: structure, systems and finishes held to one standard, whether a detail is in the entry hall or behind a wall.",
    image: "/images/feature-estates.jpg",
    drawing: "elevation" as const,
    caption: "Main residence, west elevation",
  },
  {
    id: "hillside",
    kicker: "Complex sites",
    title: "Hillside & Difficult Lots",
    body: "Views come with engineering. Caissons, grade beams, shoring, retaining walls, drainage and hauling are planned before ground is broken, with the geotechnical and structural engineers at the table, so the hardest part of the project is settled on paper rather than discovered on site.",
    image: "/images/feature-hillside.jpg",
    drawing: "elevation" as const,
    caption: "Section through a hillside foundation",
  },
  {
    id: "renovation",
    kicker: "Transform",
    title: "Whole-Home Renovation",
    body: "The best renovations look as if the house was always that way. We open up plans, add space and bring structure and systems up to today's standards, while protecting what is worth keeping and, where you are living nearby, keeping the work clean, quiet and secure.",
    image: "/images/feature-renovation.jpg",
    drawing: "plan" as const,
    caption: "Ground floor, existing and proposed",
  },
];

export const services = [
  {
    title: "Custom Estates",
    body: "Ground-up homes built to the architect's intent, with the structure, systems and finish quality to match.",
  },
  {
    title: "Hillside & Complex Sites",
    body: "Caissons, grade beams, retaining walls and hauling logistics on steep or constrained lots, planned before ground is broken.",
  },
  {
    title: "Design-Build",
    body: "We assemble and lead the architect, engineers and interior designer, so you have one team and one contract.",
  },
  {
    title: "Whole-Home Renovation",
    body: "Structural remodels and additions that look original to the house and meet today's performance standards.",
  },
  {
    title: "Guest Houses & Pavilions",
    body: "Guest houses, pool houses, wine rooms and outdoor living pavilions, detailed to the same standard as the main residence.",
  },
  {
    title: "Preconstruction",
    body: "Feasibility, constructability review, value engineering and a detailed budget before you commit to building.",
  },
];

export const process = [
  {
    step: "01",
    title: "Private Consultation",
    body: "We meet at your property or our office to understand how you live, what you want to build and the investment you have in mind.",
  },
  {
    step: "02",
    title: "Feasibility & Budget",
    body: "Site review, zoning and soils considerations, and a realistic budget range, so the design starts from facts.",
  },
  {
    step: "03",
    title: "Design & Preconstruction",
    body: "We work alongside your architect to price, refine and engineer the plans, and manage permitting.",
  },
  {
    step: "04",
    title: "Construction",
    body: "A dedicated superintendent on site daily, weekly written reports, and a clean, secure, respectful jobsite.",
  },
  {
    step: "05",
    title: "Handover & Care",
    body: "A full walkthrough, documented systems training, and warranty service long after you move in.",
  },
];

/**
 * Client testimonials. Only add real quotes, used with the client's permission.
 * The section stays hidden while this array is empty.
 */
export const testimonials: { quote: string; author: string; context: string }[] = [
  // { quote: "...", author: "Homeowner", context: "Hillside residence, Calabasas" },
];

/** Publications or awards. Hidden while empty. */
export const recognition: string[] = [
  // "Featured in Luxe Interiors + Design",
];

/**
 * Common questions. Answers describe the firm's process in general terms.
 * TODO: review each answer with Huizar Builders before launch.
 */
export const faqs = [
  {
    q: "Do you work with our architect, or can you provide design?",
    a: "Both. Many clients come to us with an architect already engaged, and we work alongside them from early design. If you are starting from scratch, we can assemble and lead the architect, engineers and interior designer under a single design-build contract.",
  },
  {
    q: "When should we bring a builder into the project?",
    a: "Ideally before the design is finished. Pricing the drawings while they can still change keeps the design and the budget aligned, and avoids redesign after bids come back.",
  },
  {
    q: "How are budgets and pricing handled?",
    a: "Every budget is line-item and open-book. You see what each part of the house costs, how allowances are tracking and where decisions affect the total, at every stage. Contract structure is discussed at the first consultation.",
  },
  {
    q: "How long does a custom home take to build?",
    a: "It depends on size, site conditions, complexity and permitting. After the feasibility review we provide a detailed schedule, and it is updated in every weekly report so you always know where the project stands.",
  },
  {
    q: "Can you build on a hillside or a difficult lot?",
    a: "Yes. Steep and constrained sites are a speciality. Foundations, shoring, retaining, drainage and access are planned with the engineers before construction starts.",
  },
  {
    q: "Do you take on renovations and additions?",
    a: "Yes: whole-home renovations, structural remodels and additions, as well as guest houses, pool houses and pavilions, built to the same standard as a new home.",
  },
  {
    q: "What happens after we move in?",
    a: "Handover includes a full walkthrough, documentation of every system and training on how to run the house. Warranty service continues after you move in, with the same team you built with.",
  },
];

export const inquiryOptions = {
  projectTypes: [
    "New custom home",
    "Hillside / complex site",
    "Whole-home renovation",
    "Addition",
    "Guest house / pavilion",
    "Not sure yet",
  ],
  // Phrased as an "anticipated investment" range, the convention among luxury builders.
  budgets: [
    "$1M – $2.5M",
    "$2.5M – $5M",
    "$5M – $10M",
    "$10M+",
    "Prefer to discuss",
  ],
  timelines: [
    "Ready to start within 6 months",
    "6 – 12 months",
    "12+ months",
    "Still exploring",
  ],
  siteStatus: [
    "I own the lot / home",
    "In escrow",
    "Searching for a property",
  ],
};
