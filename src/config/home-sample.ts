/**
 * Homepage content (design sample v2).
 *
 * All copy and imagery for the homepage lives here so it can be edited without
 * touching components. Images are placeholders rendered in-house: replace any
 * `src` with licensed photography (same aspect ratio) and update `alt`.
 *
 * Nothing here claims stock, prices, specifications, offices or guaranteed
 * service in a city: those are confirmed per quotation.
 */

export type Media = { src: string; alt: string };

/* ───────────────────────── 1. Hero ───────────────────────── */

export type HeroSlide = {
  id: string;
  headline: string;
  description: string;
  cta: { label: string; href?: string; quote?: boolean };
  image: Media;
  /** Where the subject sits, so narrow screens crop to it. */
  focus: "right" | "center";
};

export const heroSlides: HeroSlide[] = [
  {
    id: "rentals",
    headline: "Power Your Business with Smart Laptop Rentals.",
    description:
      "Flexible laptop rental solutions designed for growing teams, enterprises and businesses.",
    cta: { label: "Explore Laptop Rentals", href: "/laptop-rental" },
    image: { src: "/images/home/hero-studio.svg", alt: "An open laptop on a dark studio set" },
    focus: "right",
  },
  {
    id: "scale",
    headline: "Scale Your Team. Not Your IT Costs.",
    description:
      "Get the right laptops for your employees, projects and business expansion without heavy upfront investment.",
    cta: { label: "Get a Free Quote", quote: true },
    image: { src: "/images/home/hero-fleet.svg", alt: "A row of identical laptops ready for a team" },
    focus: "right",
  },
  {
    id: "technology",
    headline: "Your Business Deserves the Right Technology.",
    description:
      "From premium MacBooks to powerful business laptops, find the right technology for every requirement.",
    cta: { label: "Explore Our Laptops", href: "/laptops" },
    image: { src: "/images/home/hero-lineup.svg", alt: "A silver laptop and a graphite laptop side by side" },
    focus: "right",
  },
];

/** Seconds each slide stays before the next one. */
export const heroSlideSeconds = 7;

/* ───────────────────────── 2. Why rent ───────────────────────── */

export const whyRent = {
  eyebrow: "Why rent",
  title: "Why Invest in Laptops When You Can Rent Smarter?",
  description:
    "Give your business the flexibility to access the right technology without unnecessary upfront investment.",
  benefits: [
    { title: "Lower Initial Investment", description: "Preserve capital for important business activities." },
    { title: "Flexible Business Scaling", description: "Arrange laptops when your team or project requirements grow." },
    { title: "Simplified IT Management", description: "Get support and maintenance according to agreed rental terms." },
    { title: "Faster Employee Onboarding", description: "Get laptops ready for new employees and business expansion." },
    { title: "Technology Flexibility", description: "Choose configurations based on your changing business requirements." },
    { title: "Predictable Expenses", description: "Plan your IT expenses with structured rental arrangements." },
  ],
  images: {
    lead: { src: "/images/home/hero-studio.svg", alt: "A laptop prepared for a business user" },
    fleet: { src: "/images/home/hero-fleet.svg", alt: "Matching laptops lined up for a new team" },
    lineup: { src: "/images/home/hero-lineup.svg", alt: "Two laptop configurations side by side" },
  },
};

/* ───────────────────────── 3. Brands ───────────────────────── */

export type Brand = {
  id: string;
  name: string;
  /** Official logo (Simple Icons, CC0); trademarks belong to their owners. */
  logo: string;
  /** What to ask for. No availability, specification or price claims. */
  summary: string;
  image: Media;
};

export const brandSection = {
  eyebrow: "Laptop brands",
  title: "Leading Laptop Brands. One Business Partner.",
  description:
    "Choose from leading laptop brands and configurations that match your business requirements.",
  note: "Models, configurations and availability are confirmed in your quotation. Brand names and logos are trademarks of their respective owners.",
};

export const brands: Brand[] = [
  {
    id: "apple",
    name: "Apple",
    logo: "/images/brands/apple.svg",
    summary: "MacBook laptops for teams that work on macOS, from design studios to leadership.",
    image: { src: "/images/laptops/macbook.svg", alt: "A MacBook-style laptop" },
  },
  {
    id: "dell",
    name: "Dell",
    logo: "/images/brands/dell.svg",
    summary: "Business laptops and mobile workstations for offices, engineering and operations teams.",
    image: { src: "/images/laptops/business.svg", alt: "A business laptop" },
  },
  {
    id: "lenovo",
    name: "Lenovo",
    logo: "/images/brands/lenovo.svg",
    summary: "Business and developer laptops for teams that need dependable everyday machines.",
    image: { src: "/images/laptops/developer.svg", alt: "A developer laptop" },
  },
  {
    id: "hp",
    name: "HP",
    logo: "/images/brands/hp.svg",
    summary: "Business laptops for office, sales and support roles, and workstations for heavier work.",
    image: { src: "/images/laptops/workstation.svg", alt: "A workstation laptop" },
  },
  {
    id: "asus",
    name: "ASUS",
    logo: "/images/brands/asus.svg",
    summary: "Laptops for analytics, creative and performance-heavy roles.",
    image: { src: "/images/laptops/performance.svg", alt: "A performance laptop" },
  },
];

/* ───────────────────────── 4. Cities ───────────────────────── */

export type City = {
  id: string;
  name: string;
  /** Used only to place the marker on the map. */
  lat: number;
  lng: number;
  description: string;
};

export const citySection = {
  eyebrow: "Cities",
  title: "Technology Solutions Across India's Major Business Hubs.",
  description: "Supporting businesses with laptop rental and sales solutions across key Indian cities.",
  note: "Delivery and support arrangements for each city are confirmed in your quotation.",
};

/** Edit freely: add, remove or reorder cities. Descriptions must not claim offices. */
export const cities: City[] = [
  {
    id: "delhi-ncr",
    name: "Delhi NCR",
    lat: 28.61,
    lng: 77.21,
    description:
      "For corporate offices, startups and enterprises across Delhi, Gurugram and Noida: laptops for new teams, projects and office moves.",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    lat: 19.08,
    lng: 72.88,
    description:
      "For financial, media and corporate teams that need business laptops arranged around tight start dates.",
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    lat: 12.97,
    lng: 77.59,
    description:
      "For software companies and startups hiring in waves: developer laptops and MacBooks for engineering teams.",
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    lat: 17.39,
    lng: 78.49,
    description:
      "For IT services, delivery centres and growing enterprises that need consistent configurations at volume.",
  },
  {
    id: "chennai",
    name: "Chennai",
    lat: 13.08,
    lng: 80.27,
    description:
      "For IT, manufacturing and back-office teams with project-based and long-term laptop requirements.",
  },
  {
    id: "kolkata",
    name: "Kolkata",
    lat: 22.57,
    lng: 88.36,
    description:
      "For corporate offices, BPO operations and institutions in eastern India planning bulk requirements.",
  },
  {
    id: "pune",
    name: "Pune",
    lat: 18.52,
    lng: 73.86,
    description:
      "For IT parks, engineering firms and training teams that need laptops for projects and new batches.",
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    lat: 23.02,
    lng: 72.57,
    description:
      "For growing businesses, institutions and enterprises in Gujarat equipping new offices and teams.",
  },
];

/* ───────────────────────── 5. Why choose ───────────────────────── */

export const partner = {
  eyebrow: "Why Supply India",
  title: "More Than Laptop Rentals. A Business Technology Partner.",
  points: [
    {
      title: "Rental and sales under one roof",
      description: "Rent where flexibility matters and buy where ownership makes sense, from one partner.",
    },
    {
      title: "Flexible laptop requirements",
      description: "From a few machines for a short project to long-term plans for whole departments.",
    },
    {
      title: "Bulk business requirements",
      description: "Quantity-based quotations and uniform configurations for large rollouts.",
    },
    {
      title: "Multiple laptop brands",
      description: "Apple, Dell, Lenovo, HP and ASUS options, matched to each role.",
    },
    {
      title: "Corporate procurement support",
      description: "Clear quotations and documentation that work for procurement and finance teams.",
    },
    {
      title: "Business-focused service",
      description: "Recommendations start with how your teams work, not with a fixed package.",
    },
    {
      title: "A dedicated inquiry and quotation process",
      description: "Share your requirement once; one team follows it from quotation to delivery.",
    },
  ],
};

/* ───────────────────────── 6. Final CTA ───────────────────────── */

export const finalQuote = {
  eyebrow: "Get a quotation",
  title: "Let's Find the Right Technology for Your Business.",
  description:
    "Tell us what your business needs. Our team will help you find the right laptop solution.",
};
