/**
 * Copy and imagery for the homepage (src/app/page.tsx).
 *
 * Photos live in /public/images/home/photos. Swap any file for your own
 * photography with the same name, or change the path here.
 *
 * Statements stay general: the exact configuration, tenure, support and
 * delivery terms are whatever each quotation sets out.
 */

export type Photo = { src: string; alt: string };

const photo = (name: string, alt: string): Photo => ({
  src: `/images/home/photos/${name}.jpg`,
  alt,
});

export const homeHeroCarousel = {
  title: "Rent Laptops. Power Your Business. Anywhere in India.",
  description:
    "Business-ready MacBook, HP, Dell and Lenovo laptops on flexible monthly rental, delivered to your office or your team's doorstep.",
  price: { lead: "Starting at", amount: "₹799", unit: "/month" },
  primary: { label: "Explore Laptops", href: "/laptops" },
  quoteCta: "Get a Rental Quote",
  /** Background slides. Each caption names what the photo shows. */
  slides: [
    { id: "workspace", caption: "Premium laptops for every role", image: photo("hero-1", "") },
    { id: "teams", caption: "Bulk rollouts for growing teams", image: photo("hero-2", "") },
    { id: "anywhere", caption: "Delivered across India", image: photo("hero-3", "") },
  ],
};

export type IconName =
  | "piggy-bank"
  | "refresh"
  | "wrench"
  | "users"
  | "cpu"
  | "target"
  | "laptop"
  | "file-text"
  | "truck"
  | "headset";

export const homeWhyRent = {
  eyebrow: "Why rent laptops",
  title: "Why Businesses Choose Laptop Rentals",
  description: "Everything your team needs to work, without the cost and hassle of owning it.",
  cards: [
    {
      id: "save-money",
      icon: "piggy-bank",
      title: "Save Money",
      text: "Swap a large upfront purchase for one predictable monthly rental.",
      image: photo("why-save", "A business owner reviewing costs on a laptop"),
    },
    {
      id: "upgrade",
      icon: "refresh",
      title: "Easy to Upgrade",
      text: "Move to newer configurations as your needs change.",
      image: photo("why-upgrade", "A new laptop being unboxed"),
    },
    {
      id: "maintenance",
      icon: "wrench",
      title: "No Maintenance Stress",
      text: "Repairs and replacements handled as per your rental terms.",
      image: photo("why-maintenance", "A technician servicing a laptop"),
    },
    {
      id: "flexible",
      icon: "users",
      title: "Flexible for Your Team",
      text: "Add or return laptops as your headcount grows or shrinks.",
      image: photo("why-flexible", "A team working together on laptops"),
    },
    {
      id: "latest",
      icon: "cpu",
      title: "Use the Latest Technology",
      text: "Current business laptops, configured for each role.",
      image: photo("why-latest", "A modern thin laptop on a desk"),
    },
    {
      id: "focus",
      icon: "target",
      title: "Focus on Your Business",
      text: "We look after the devices. Your team looks after the work.",
      image: photo("why-focus", "A professional working focused on a laptop"),
    },
  ] satisfies { id: string; icon: IconName; title: string; text: string; image: Photo }[],
};

export const homeBrands = {
  eyebrow: "Laptops on rent",
  title: "Find the Right Device for Your Team",
  description: "Leading brands, configured to each role and delivered ready to work.",
  cta: "View Laptops",
  cards: [
    {
      id: "apple",
      brand: "Apple MacBook",
      models: "MacBook Air · MacBook Pro",
      text: "Fast, silent and long-lasting for design, development and leadership teams.",
      href: "/laptops#macbook",
      image: photo("brand-apple", "Apple MacBook laptop"),
    },
    {
      id: "hp",
      brand: "HP",
      models: "EliteBook · ProBook",
      text: "Dependable business laptops for everyday office, sales and support work.",
      href: "/laptops#business",
      image: photo("brand-hp", "HP business laptop"),
    },
    {
      id: "dell",
      brand: "Dell",
      models: "Latitude · XPS · Precision",
      text: "From thin travel machines to workstations for heavy engineering loads.",
      href: "/laptops#premium",
      image: photo("brand-dell", "Dell laptop"),
    },
    {
      id: "lenovo",
      brand: "Lenovo",
      models: "ThinkPad · ThinkBook",
      text: "Rugged, comfortable laptops for IT, developer and operations teams.",
      href: "/laptops#developer",
      image: photo("brand-lenovo", "Lenovo ThinkPad laptop"),
    },
  ],
};

export const homeAudiences = {
  eyebrow: "Who we serve",
  title: "Built for Businesses",
  description: "Whatever the size of your team, we plan the rollout around how you work.",
  cards: [
    {
      id: "startups",
      title: "Startups & Growing Businesses",
      text: "Scale your team without locking capital into hardware.",
      href: "/industries#startups",
      image: photo("biz-startups", "A startup team working in a modern office"),
    },
    {
      id: "it",
      title: "IT & Software Companies",
      text: "Developer-ready machines for engineers and project teams.",
      href: "/industries#it-software",
      image: photo("biz-it", "A software developer coding on a laptop"),
    },
    {
      id: "remote",
      title: "Remote & Hybrid Teams",
      text: "Laptops shipped to employees, wherever they work from.",
      href: "/laptop-rental",
      image: photo("biz-remote", "A professional working from home on a laptop"),
    },
    {
      id: "enterprise",
      title: "Corporate Enterprises",
      text: "Large rollouts, replacements and upgrades through one partner.",
      href: "/industries#enterprises",
      image: photo("biz-enterprise", "A corporate meeting with laptops"),
    },
    {
      id: "training",
      title: "Training & Education",
      text: "Identical, ready-to-use laptops for every batch and classroom.",
      href: "/industries#events-training",
      image: photo("biz-training", "A training session with laptops"),
    },
    {
      id: "events",
      title: "Events & Project Teams",
      text: "Short-term rentals for conferences, launches and projects.",
      href: "/industries#events-training",
      image: photo("biz-events", "A conference audience with laptops"),
    },
  ],
};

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
  eyebrow: "PAN India presence",
  title: "Laptops Delivered Across India",
  description:
    "From metros to growing business hubs, we deliver, set up and support rental laptops for teams across the country.",
  note: "Don't see your city? We arrange delivery to many more locations on request.",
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

export const homeHowItWorks = {
  eyebrow: "How it works",
  title: "Four Simple Steps to Get Your Team Running",
  steps: [
    { icon: "laptop", title: "Choose Devices", text: "Pick the laptops and configurations your team needs." },
    { icon: "file-text", title: "Get a Quote", text: "Receive a clear quotation with pricing and terms." },
    { icon: "truck", title: "Doorstep Delivery", text: "Laptops arrive ready to use at your office or homes." },
    { icon: "headset", title: "Ongoing Support", text: "One team to call throughout your rental." },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

export const homeFinal = {
  eyebrow: "Get started",
  title: "Ready to Equip Your Team?",
  description: "Tell us how many laptops you need and where. We'll send a tailored rental quotation.",
  cta: "Request a Rental Quote",
  secondary: { label: "Talk to our team", href: "/contact-us" },
  image: photo("final-cta", ""),
};
