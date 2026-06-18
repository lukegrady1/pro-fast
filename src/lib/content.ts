/**
 * content.ts — single source of truth for all site copy + data.
 *
 * Tags: [REAL] = confirmed real fact · [PH] = placeholder, REPLACE BEFORE LAUNCH.
 * Do a find-pass on "[PH]" across this file before going live.
 */

export type Track = "residential" | "commercial";

export interface ServiceItem {
  slug: string;
  title: string;
  /** Phosphor icon name (resolved in lib/icons.ts) */
  icon: string;
  blurb: string; // one-liner for cards
  description: string; // 2-3 sentences for service pages
  inclusions: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

export interface Stat {
  value: number;
  /** rendered as prefix/suffix around the animated number */
  prefix?: string;
  suffix?: string;
  label: string;
  /** when true the counter shows e.g. "< 24" */
  decimals?: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// BUSINESS / NAP
// ─────────────────────────────────────────────────────────────────────────────

export const business = {
  name: "Pro-Fast Sheet Metal & Ductwork LLC", // [REAL]
  shortName: "Pro-Fast", // [REAL]
  phone: "508-981-7055", // [REAL]
  phoneHref: "tel:+15089817055", // [REAL]
  email: "info@profasthvac.com", // [PH]
  address: {
    street: "729 Farm Rd", // [PH] — confirm
    city: "Marlborough",
    state: "MA",
    zip: "01752",
  },
  hours: "Mon–Fri 7:00a–5:00p · 24/7 Emergency", // [PH]
  hoursStructured: [
    { days: "Monday – Friday", time: "7:00 AM – 5:00 PM" }, // [PH]
    { days: "Emergency Service", time: "24/7" }, // [PH]
  ],
  yearEstablished: 2009, // [PH]
  rating: 4.9, // [PH]
  reviewCount: 80, // [PH]
  // Google Maps embed (address-based, no API key). [PH] — confirm address.
  mapEmbedSrc:
    "https://www.google.com/maps?q=729+Farm+Rd,+Marlborough,+MA+01752&output=embed",
  social: {
    google: "#", // [PH]
  },
} as const;

export const serviceAreas = [
  // [PH] — trim/confirm
  "Marlborough",
  "Northborough",
  "Westborough",
  "Southborough",
  "Shrewsbury",
  "Hudson",
  "Boylston",
  "West Boylston",
  "Worcester",
  "Framingham",
  "Berlin",
  "Bolton",
  "Grafton",
];

export const certifications = [
  // [PH]
  "EPA Certified",
  "NATE Technicians",
  "MA Sheet Metal License",
  "Licensed & Insured",
];

export const trustStrip = [
  { label: "4.9 ★ Rated", note: "80+ Google reviews" }, // [PH]
  { label: "15+ Years", note: "Serving MetroWest" }, // [PH]
  { label: "Licensed & Insured", note: "EPA · NATE · MA" }, // [PH]
  { label: "24/7 Emergency", note: "When it counts" }, // [PH]
];

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────────────────────

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Residential", href: "/residential" },
  { label: "Commercial", href: "/commercial" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES (dual-track)
// ─────────────────────────────────────────────────────────────────────────────

export const services: Record<Track, ServiceItem[]> = {
  residential: [
    {
      slug: "ac-installation-repair",
      title: "AC Installation & Repair",
      icon: "Snowflake",
      blurb: "Cooling that runs quiet, efficient, and reliably all summer.",
      description:
        "From same-day repairs to full system replacements, we size and install central air that actually fits your home. No upsells you don't need — just the right system, dialed in.",
      inclusions: [
        "Diagnostics & same-day repair",
        "High-efficiency system replacement",
        "Proper load sizing (Manual J)",
        "Seasonal tune-ups & maintenance",
      ],
    },
    {
      slug: "heating-furnace",
      title: "Heating & Furnace Service",
      icon: "Flame",
      blurb: "Furnace and boiler service that keeps New England winters out.",
      description:
        "We service, repair, and replace gas, oil, and electric heating systems. Safety-first inspections and clean, efficient installs that hold up to a Massachusetts winter.",
      inclusions: [
        "Furnace & boiler repair",
        "High-efficiency replacements",
        "Safety & combustion inspection",
        "Annual heating tune-ups",
      ],
    },
    {
      slug: "ductless-mini-splits",
      title: "Ductless Mini-Splits",
      icon: "ThermometerSimple",
      blurb: "Room-by-room comfort with no ductwork required.",
      description:
        "Mitsubishi and Carrier mini-split systems for additions, finished basements, and older homes. Heating and cooling in one quiet, efficient unit — zoned exactly where you need it.",
      inclusions: [
        "Single & multi-zone systems",
        "Heating + cooling in one unit",
        "Ideal for additions & retrofits",
        "Whisper-quiet operation",
      ],
    },
    {
      slug: "indoor-air-quality",
      title: "Indoor Air Quality & Ventilation",
      icon: "Wind",
      blurb: "Cleaner, healthier air through smarter ventilation.",
      description:
        "Whole-home filtration, humidity control, and balanced ventilation that moves stale air out and fresh air in. We treat airflow as engineering, not an afterthought.",
      inclusions: [
        "Whole-home air filtration",
        "Humidifiers & dehumidifiers",
        "Energy-recovery ventilation",
        "Duct cleaning & sealing",
      ],
    },
  ],
  commercial: [
    {
      slug: "commercial-hvac",
      title: "Commercial HVAC Systems",
      icon: "Buildings",
      blurb: "Design, install, and service for spaces that can't go down.",
      description:
        "Packaged systems, split systems, and controls for offices, retail, and light industrial. We plan for serviceability and uptime from day one — not just the install.",
      inclusions: [
        "System design & engineering",
        "Install & commissioning",
        "Preventive maintenance contracts",
        "Priority commercial service",
      ],
    },
    {
      slug: "sheet-metal-fabrication",
      title: "Custom Sheet Metal Fabrication",
      icon: "Wrench",
      blurb: "In-house fabrication, cut to spec, fit to the millimeter.",
      description:
        "Our shop fabricates custom duct, fittings, and transitions to your drawings. Precision metalwork that arrives on spec and on schedule, ready to hang.",
      inclusions: [
        "Custom duct & fittings",
        "Spiral & rectangular runs",
        "Architectural & specialty metal",
        "Shop drawings & takeoffs",
      ],
    },
    {
      slug: "ductwork-design",
      title: "Ductwork Design & Installation",
      icon: "FlowArrow",
      blurb: "Engineered duct runs that balance, fit, and pass inspection.",
      description:
        "Full ductwork design and installation for new construction and retrofits. Properly sized, sealed, and supported — coordinated with your trades to stay out of the way.",
      inclusions: [
        "Load calc & duct design",
        "New construction rough-in",
        "Retrofit & re-routing",
        "Trade coordination",
      ],
    },
    {
      slug: "rooftop-units-retrofits",
      title: "Rooftop Units (RTUs) & Retrofits",
      icon: "Factory",
      blurb: "RTU changeouts and retrofits, planned around your operations.",
      description:
        "Crane-set rooftop unit replacements, curb adapters, and efficiency retrofits. We schedule around your business so the lights stay on while the work gets done.",
      inclusions: [
        "RTU changeout & crane set",
        "Curb adapters & transitions",
        "Controls & economizer upgrades",
        "After-hours scheduling",
      ],
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// STATS  (count-up)
// ─────────────────────────────────────────────────────────────────────────────

export const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Years in business" }, // [PH]
  { value: 2400, suffix: "+", label: "Jobs completed" }, // [PH]
  { value: 24, prefix: "< ", suffix: " hr", label: "Typical response" }, // [PH]
  { value: 100, suffix: "%", label: "Licensed & insured" }, // [REAL-ish]
];

// ─────────────────────────────────────────────────────────────────────────────
// PROCESS
// ─────────────────────────────────────────────────────────────────────────────

export const processSteps = [
  {
    num: "01",
    title: "Call or request a quote",
    body: "Tell us what you need. Homeowner or GC, we'll talk specifics and book a visit fast.",
  },
  {
    num: "02",
    title: "We plan & price it precisely",
    body: "A clear, itemized scope and a fair price — no vague estimates, no surprise add-ons.",
  },
  {
    num: "03",
    title: "Fast, clean install — done right",
    body: "Our crew shows up on schedule, works clean, and leaves you with a system built to last.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS  [PH]
// ─────────────────────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    quote:
      "Pro-Fast had our AC back up and running the same day — clean work, fair price.",
    name: "Homeowner",
    location: "Northborough",
  },
  {
    quote:
      "On-spec ductwork, delivered on schedule. Our GC's go-to sheet metal shop.",
    name: "Project Manager",
    location: "Marlborough",
  },
  {
    quote:
      "Replaced our whole system and walked us through every option. No pressure, just pros.",
    name: "Homeowner",
    location: "Shrewsbury",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMMERCIAL PROOF POINTS  [PH]
// ─────────────────────────────────────────────────────────────────────────────

export const commercialProof = [
  {
    title: "In-house fabrication",
    body: "Our own shop means we control quality and lead times instead of waiting on a supplier.",
  },
  {
    title: "On-spec, on-schedule",
    body: "Shop drawings, submittals, and a crew that hits the dates your project plan depends on.",
  },
  {
    title: "Built to coordinate",
    body: "We work cleanly alongside other trades and keep the GC informed at every milestone.",
  },
];
