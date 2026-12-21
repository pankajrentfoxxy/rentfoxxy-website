/**
 * Copy and imagery for the homepage (src/app/page.tsx) and /locations.
 *
 * Photos live in /public/images/home/photos. Swap any file for your own
 * photography with the same name, or change the path here.
 *
 * Service figures below (rental availability, support response, repair /
 * replacement window) are the ones RentFoxxy supplied in the homepage brief.
 * Change them here if your terms change; nothing else on the page restates them.
 */

export type Photo = { src: string; alt: string };

const photo = (name: string, alt: string): Photo => ({
  src: `/images/home/photos/${name}.jpg`,
  alt,
});

export type IconName =
  | "rupee"
  | "user-plus"
  | "settings"
  | "calendar"
  | "headset"
  | "truck"
  | "clipboard"
  | "file-text"
  | "check"
  | "clock"
  | "wrench"
  | "trending-up";

/* ───────────── 1 · Hero ───────────── */

export const homeHero = {
  eyebrow: "Corporate laptop rental across India",
  title: "Power Your Business with Smart Laptop Rentals",
  price: { lead: "Starting at", amount: "₹799/-", unit: "per laptop, per month" },
  description:
    "Affordable laptop rental solutions for offices, MNCs, startups and educational institutions across India.",
  cta: "Get a Bulk Rental Quote",
  minimumOrder: "Minimum order: 5 laptops",
  comparison: {
    buy: { label: "BUY", amount: "₹50,000", detail: "One-time investment", tag: "Traditional Choice" },
    rent: { label: "RENT", amount: "₹799", detail: "Starting monthly rental", tag: "SMARTER CHOICE" },
    tagline: "Grow Your Business, Not Your Expenses.",
  },
  indicators: [
    { icon: "clock", value: "24 Hours", label: "Rental Availability" },
    { icon: "headset", value: "1 Hour", label: "Virtual Support" },
    { icon: "wrench", value: "7 Days", label: "Purchase Repair/\u200BReplacement Window" },
    { icon: "calendar", value: "Flexible", label: "Rental Tenure" },
  ] satisfies { icon: IconName; value: string; label: string }[],
};

/* ───────────── 2 · Why rent ───────────── */

export const homeWhyRent = {
  eyebrow: "Why rent",
  title: "Why Choose Laptop Rentals?",
  cards: [
    {
      id: "investment",
      icon: "rupee",
      title: "Lower Upfront Investment",
      text: "A small monthly rental instead of a large purchase.",
      image: photo("why-save", "Two colleagues reviewing figures on a laptop"),
    },
    {
      id: "expansion",
      icon: "user-plus",
      title: "Easy Team Expansion",
      text: "Add laptops as fast as you hire.",
      image: photo("why-flexible", "A growing team working together on laptops"),
    },
    {
      id: "management",
      icon: "settings",
      title: "Hassle-Free Management",
      text: "One partner for devices, swaps and returns.",
      image: photo("why-focus", "A professional working on a laptop"),
    },
    {
      id: "duration",
      icon: "calendar",
      title: "Flexible Rental Duration",
      text: "Rent for the months you need, short or long term.",
      image: photo("why-latest", "A laptop on a desk beside a coffee cup"),
    },
    {
      id: "support",
      icon: "headset",
      title: "Technical Support",
      text: "Help when a laptop needs attention.",
      image: photo("why-maintenance", "A technician servicing a laptop"),
    },
    {
      id: "delivery",
      icon: "truck",
      title: "Pan-India Delivery",
      text: "Laptops delivered to offices across India.",
      image: photo("why-delivery", "A courier unloading boxes from a delivery van"),
    },
  ] satisfies { id: string; icon: IconName; title: string; text: string; image: Photo }[],
};

/* ───────────── 3 · Laptop rental options ───────────── */

export const homeLaptopOptions = {
  eyebrow: "Laptops on rent",
  title: "Our Laptop Rental Options",
  description: "Popular business series, configured to each role.",
  cta: "View Options",
  cards: [
    { id: "dell-latitude", brand: "Dell", series: "Latitude", use: "Everyday business", image: photo("series-dell-latitude", "Dell laptop") },
    { id: "hp-probook", brand: "HP", series: "ProBook", use: "Office & operations", image: photo("series-hp-probook", "HP laptop") },
    { id: "lenovo-thinkpad", brand: "Lenovo", series: "ThinkPad", use: "IT & engineering", image: photo("series-lenovo-thinkpad", "Lenovo ThinkPad laptop") },
    { id: "acer-aspire", brand: "Acer", series: "Aspire", use: "Training & admin", image: photo("series-acer-aspire", "Acer laptop") },
    { id: "asus-vivobook", brand: "ASUS", series: "VivoBook", use: "Light & portable", image: photo("series-asus-vivobook", "ASUS laptop") },
    { id: "hp-victus", brand: "HP", series: "Victus", use: "Design & heavy workloads", image: photo("series-hp-victus", "HP performance laptop") },
  ],
};

/* ───────────── 4 · Who we serve ───────────── */

export const homeAudiences = {
  eyebrow: "Who we serve",
  title: "Built for Every Kind of Organisation",
  cards: [
    { id: "corporate", title: "Corporate Offices", href: "/industries#enterprises", image: photo("serve-corporate", "") },
    { id: "startups", title: "Startups & MNCs", href: "/industries#startups", image: photo("serve-startups", "") },
    { id: "colleges", title: "Colleges & Universities", href: "/industries#events-training", image: photo("serve-colleges", "") },
    { id: "enterprise", title: "Enterprises & Institutions", href: "/industries#enterprises", image: photo("serve-enterprise", "") },
  ],
};

/* ───────────── 5 · How it works ───────────── */

export const homeHowItWorks = {
  eyebrow: "How it works",
  title: "Four Simple Steps",
  steps: [
    { icon: "clipboard", title: "Share Your Requirement", text: "Quantity, configuration, tenure and city." },
    { icon: "file-text", title: "Get a Rental Quote", text: "A clear quotation with pricing and terms." },
    { icon: "check", title: "Confirm Your Order", text: "Finalise details with your account contact." },
    { icon: "truck", title: "Get Laptops Delivered", text: "Ready to use at your office." },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

/* ───────────── 6 · PAN-India coverage ───────────── */

/**
 * Delivery coverage shown on the India map (homepage and /locations).
 * Keep this list to cities you actually deliver to. `isHub` marks the larger
 * pins. Coordinates are latitude / longitude in degrees.
 */
export type City = {
  name: string;
  state: string;
  lat: number;
  lon: number;
  isHub?: boolean;
  /** Where a hub's label sits beside its pin, so neighbours don't collide. */
  labelSide?: "top" | "start" | "end";
};

export const homeCoverage = {
  eyebrow: "PAN-India coverage",
  title: "One Rental Partner. Business Coverage Across India.",
  description:
    "Corporate laptop rentals delivered to offices and teams in metros and growing business cities, all managed through one partner.",
  note: "Don't see your city? Ask us about delivery to your location.",
  cta: "Check delivery to your city",
  cities: [
    { name: "Delhi NCR", state: "Delhi", lat: 28.61, lon: 77.21, isHub: true },
    { name: "Mumbai", state: "Maharashtra", lat: 19.08, lon: 72.88, isHub: true, labelSide: "start" },
    { name: "Bengaluru", state: "Karnataka", lat: 12.97, lon: 77.59, isHub: true, labelSide: "start" },
    { name: "Hyderabad", state: "Telangana", lat: 17.39, lon: 78.49, isHub: true },
    { name: "Chennai", state: "Tamil Nadu", lat: 13.08, lon: 80.27, isHub: true, labelSide: "end" },
    { name: "Kolkata", state: "West Bengal", lat: 22.57, lon: 88.36, isHub: true },
    { name: "Pune", state: "Maharashtra", lat: 18.52, lon: 73.86 },
    { name: "Ahmedabad", state: "Gujarat", lat: 23.02, lon: 72.57 },
    { name: "Jaipur", state: "Rajasthan", lat: 26.91, lon: 75.79 },
    { name: "Chandigarh", state: "Chandigarh", lat: 30.73, lon: 76.78 },
    { name: "Lucknow", state: "Uttar Pradesh", lat: 26.85, lon: 80.95 },
    { name: "Indore", state: "Madhya Pradesh", lat: 22.72, lon: 75.86 },
    { name: "Bhubaneswar", state: "Odisha", lat: 20.3, lon: 85.82 },
    { name: "Guwahati", state: "Assam", lat: 26.14, lon: 91.74 },
    { name: "Kochi", state: "Kerala", lat: 9.93, lon: 76.27 },
    { name: "Coimbatore", state: "Tamil Nadu", lat: 11.02, lon: 76.96 },
  ] satisfies City[],
};

/* ───────────── 7 · Final CTA ───────────── */

export const homeFinal = {
  title: "Need 5, 50 or 500+ Laptops?",
  description: "Let's find the right laptop rental solution for your business.",
  cta: "Request a Bulk Rental Quote",
  secondary: { label: "Talk to our team", href: "/contact-us" },
};
