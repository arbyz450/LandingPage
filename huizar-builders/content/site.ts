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
    location: "Hillside Estate",
    details: "6,800 sq ft · Ground-up construction",
    image: "/images/residence-1.jpg",
  },
  {
    name: "Residence Two",
    location: "Coastal Modern",
    details: "5,200 sq ft · Design-build",
    image: "/images/residence-2.jpg",
  },
  {
    name: "Residence Three",
    location: "Equestrian Ranch",
    details: "9,400 sq ft · Main house & guest house",
    image: "/images/residence-3.jpg",
  },
  {
    name: "Residence Four",
    location: "Whole-Home Renovation",
    details: "4,600 sq ft · Structural remodel & addition",
    image: "/images/residence-4.jpg",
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
