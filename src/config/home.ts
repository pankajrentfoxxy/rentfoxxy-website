/**
 * Copy for the redesigned homepage. Everything here is a general statement of
 * how Supply India works: no statistics, client names, certifications or claims
 * about any named provider. Edit as service terms are finalised.
 */

/**
 * Homepage hero: a B2B bulk-rental pitch. Enquiry only, with no cart or
 * checkout. The starting price and minimum order are business terms: change
 * them here and the hero updates. Final pricing is always set in the quotation.
 */
export const homeHero = {
  eyebrow: "B2B laptop rentals for companies and institutions",
  title: "Power Your Business with Laptops on Rent",
  price: {
    label: "Laptop Rentals Starting at",
    amount: "₹799/-",
    note: "Final pricing depends on model, quantity and rental tenure.",
  },
  description:
    "Looking for laptops for your office, employees or business operations? Supply India provides affordable and flexible laptop rental solutions for businesses and institutions across India.",
  cta: "Get a Bulk Rental Quote",
  minimumOrder: { quantity: 5, label: "Minimum order: 5 laptops." },
  audiences: ["Corporates & MNCs", "Startups", "IT companies", "Colleges & universities"],
  image: {
    src: "/images/home/b2b/hero-workspace.webp",
    alt: "A row of business laptops set up on a meeting table in a modern office",
    width: 1536,
    height: 1024,
  },
};

/**
 * "Business Laptops Available on Rent" (CategoriesSection). Series names are
 * trademarks of their makers. Pictures are illustrative and unbranded; exact
 * models, configurations and availability are confirmed in the quotation.
 */
export const homeCategories = {
  eyebrow: "Laptop rental categories",
  title: "Business Laptops Available on Rent",
  description: "Popular business series, rented in bulk for offices, labs and classrooms.",
  cta: "Enquire for Bulk Rental",
  note: "Images are illustrative. Series names are trademarks of their respective owners. Models, configurations and availability are confirmed in your quotation.",
  items: [
    {
      id: "dell-latitude",
      title: "Dell Latitude Series",
      description: "Dependable business laptops for everyday office work and large employee rollouts.",
      image: "/images/home/b2b/latitude.webp",
    },
    {
      id: "hp-probook",
      title: "HP ProBook Series",
      description: "Practical all-rounders for operations, finance and back-office teams.",
      image: "/images/home/b2b/probook.webp",
    },
    {
      id: "lenovo-thinkpad",
      title: "Lenovo ThinkPad Series",
      description: "Sturdy workhorses with comfortable keyboards for IT, consulting and field teams.",
      image: "/images/home/b2b/thinkpad.webp",
    },
    {
      id: "acer-aspire",
      title: "Acer Aspire Series",
      description: "Budget-friendly laptops for training batches, classrooms and short projects.",
      image: "/images/home/b2b/aspire.webp",
    },
    {
      id: "asus-vivobook",
      title: "ASUS VivoBook Series",
      description: "Slim, light laptops for mobile staff, sales teams and campus use.",
      image: "/images/home/b2b/vivobook.webp",
    },
    {
      id: "hp-victus",
      title: "HP Victus Series",
      description: "Higher-performance laptops for design, development and data-heavy work.",
      image: "/images/home/b2b/victus.webp",
    },
  ],
} as const;

/** Closing bulk-enquiry band on the homepage. */
export const homeBulkCta = {
  title: "Need 5, 50 or 500+ Laptops for Your Business?",
  description:
    "Share your laptop requirements with us and get a rental solution tailored to your business needs.",
  cta: "Request a Bulk Rental Quote",
};

/**
 * Second homepage section (RentInsteadSection): a two-column buying vs
 * renting list. Rental lines stay tied to the agreement, since support,
 * replacement and upgrades depend on what each quotation includes.
 */
export const homeRentInstead = {
  title: { lead: "Why Smart Businesses", highlight: "Rent Instead of Buy" },
  buyLabel: "Buying Laptops",
  rows: [
    { buy: "Heavy upfront capital investment", rent: "No heavy upfront purchase" },
    { buy: "Capital stuck in hardware", rent: "Capital stays available for growth" },
    { buy: "Devices lose value over time", rent: "Pay according to rental agreement" },
    { buy: "Long procurement cycles", rent: "Faster device deployment" },
    { buy: "Repair and maintenance burden", rent: "Support as per agreed service terms" },
    { buy: "Replacement delays", rent: "Replacement support as per agreement" },
    { buy: "Difficult to scale quickly", rent: "Flexible device requirements" },
    { buy: "Technology becomes outdated", rent: "Upgrade when required, subject to availability" },
    { buy: "Hard to manage remote assets", rent: "Support across serviceable locations" },
  ],
} as const;

/**
 * "Built for businesses" grid (BusinessTypesSection). Each card links to the
 * matching industry on /industries where one exists.
 */
export const homeBusinessTypes = {
  title: {
    lead: "Built for Businesses That Need Devices Without",
    highlight: "Capital Blockage",
  },
  items: [
    {
      id: "startups",
      title: "Startups",
      description: "Scale from 5 to 50+ team members without spending heavily on device purchases.",
      image: "/images/home/business/startups.svg",
      href: "/industries#startups",
    },
    {
      id: "it-software",
      title: "IT & Software Companies",
      description: "Onboard developers, engineers, testers and project teams faster with business-ready laptops.",
      image: "/images/home/business/it-software.svg",
      href: "/industries#it-software",
    },
    {
      id: "remote-teams",
      title: "Offshore & Remote Teams",
      description: "Equip distributed employees across cities without managing procurement and logistics internally.",
      image: "/images/home/business/remote-teams.svg",
      href: "/laptop-rental",
    },
    {
      id: "bpo-staffing",
      title: "BPOs, KPOs & Staffing Companies",
      description: "Deploy 50, 100 or 500+ devices for large teams, client projects and multi-location operations.",
      image: "/images/home/business/bpo-staffing.svg",
      href: "/industries#bpo-kpo",
    },
    {
      id: "events-training",
      title: "Events & Training Companies",
      description: "Rent laptops, desktops, displays and IT infrastructure for conferences, workshops, expos and training programs.",
      image: "/images/home/business/events-training.svg",
      href: "/industries#events-training",
    },
    {
      id: "enterprises",
      title: "Enterprises",
      description: "Manage large-scale deployment, replacements, upgrades and asset requirements through one rental partner.",
      image: "/images/home/business/enterprises.svg",
      href: "/industries#enterprises",
    },
  ],
} as const;

/**
 * "Why rent" comparison on the homepage (SolutionsSection). Statements stay
 * general and defensible: no prices, savings figures or tax claims. Rental
 * terms (maintenance, replacement, returns) are whatever the quotation says.
 */
export const homeRentAdvantage = {
  eyebrow: "Rent vs buy",
  title: "Why Laptop Rental Makes Better Business Sense.",
  description:
    "Reduce upfront investment, scale your workforce faster, and simplify IT management with flexible laptop rental solutions.",
  buyLabel: "Buying laptops",
  factors: [
    {
      factor: "Initial Investment",
      buy: "A large capital outlay before the first employee logs in.",
      rent: "A predictable monthly rental instead of one lump sum.",
      detail: "Capital stays free for hiring, growth and operations.",
    },
    {
      factor: "Business Scalability",
      buy: "Every new hire means a new purchase; every exit leaves an idle device.",
      rent: "Add or return laptops as your headcount changes.",
      detail: "Scale within the terms of your rental agreement.",
    },
    {
      factor: "Maintenance & Support",
      buy: "Repairs, spare parts and downtime fall on your own team.",
      rent: "Maintenance and replacement covered by agreed service terms.",
      detail: "Everything is set out in writing before you start.",
    },
    {
      factor: "Technology Upgrades",
      buy: "Devices age on your books until you buy again.",
      rent: "Move to newer configurations when your term comes up.",
      detail: "No old stock to resell or write off.",
    },
    {
      factor: "Employee Onboarding",
      buy: "Procurement cycles can leave new joiners waiting for a device.",
      rent: "Laptops configured to role and planned around joining dates.",
      detail: "Teams start on day one with the right machine.",
    },
    {
      factor: "Cash Flow Management",
      buy: "A heavy one-time expense, plus unplanned repair costs later.",
      rent: "Fixed monthly costs that are easy to budget and forecast.",
      detail: "Spend follows usage, not a single purchase cycle.",
    },
  ],
  primaryCta: { label: "Explore laptop rentals", href: "/laptop-rental" },
  quoteCta: "Get a rental quote",
};

/** Four benefit cards under the hero (WhySection). `icon` is a key in WhySection. */
export const homeWhy = {
  eyebrow: "Why choose us",
  title: "Why Choose Supply India",
  description: "A rental partner built for bulk business requirements.",
  points: [
    {
      icon: "investment",
      title: "Lower Upfront Investment",
      description: "Rent instead of buying and keep your capital free for the business.",
    },
    {
      icon: "bulk",
      title: "Flexible Bulk Rentals",
      description: "From 5 laptops to 500+, for the tenure your project or team needs.",
    },
    {
      icon: "delivery",
      title: "Pan-India Delivery",
      description: "Delivery coordinated to your offices, branches and campuses across India.",
    },
    {
      icon: "support",
      title: "Dedicated Technical Support",
      description: "A support team your IT staff can reach throughout the rental.",
    },
  ],
} as const;

export const homeImpact = {
  eyebrow: "Business impact",
  title: "Less IT Complexity. More Room to Grow.",
  description: "What changes when laptops stop being a procurement project and start being a service.",
  before: "The usual way",
  after: "With Supply India",
  stories: [
    {
      title: "Reduce upfront IT investment.",
      before: "Equipping a team means a large one-time spend before any work begins.",
      after: "A monthly rental spreads the cost across the months you actually use the laptops.",
    },
    {
      title: "Onboard employees faster.",
      before: "New hires wait while devices are sourced, approved and set up.",
      after: "Laptops are planned around joining dates, so they are ready when your people are.",
    },
    {
      title: "Scale projects efficiently.",
      before: "Short projects leave hardware sitting idle once the work is done.",
      after: "Rent for the length of the project and return the devices when it ends.",
    },
    {
      title: "Simplify device procurement.",
      before: "Several vendors, quotations and follow-ups for every order.",
      after: "One partner and one quotation for every rental.",
    },
    {
      title: "Reduce internal IT workload.",
      before: "Your IT team handles sourcing, repairs and replacements in-house.",
      after: "Maintenance and replacements follow terms agreed upfront, in writing.",
    },
  ],
};

export const homeRentVsBuy = {
  eyebrow: "Rental vs buying",
  title: "Rent or buy? See the numbers first.",
  description:
    "Both have their place. Compare the trade-offs, then put in your own figures to see what each option costs over your timeline.",
};

export const homeComparison = {
  eyebrow: "Why choose Supply India",
  title: "Built around your requirement, not a standard package.",
  description: "How we approach the things that matter most in a business laptop partner.",
  note: "A general comparison that refers to no particular provider. Exact terms are confirmed in your quotation.",
  rows: [
    {
      area: "Rental flexibility",
      rentfoxxy: "Short-term, long-term and project-based tenures shaped around your requirement",
      traditional: "Tenure options vary by provider; many offer standard packages",
    },
    {
      area: "Bulk requirements",
      rentfoxxy: "Quantity-based planning for team, batch and office rollouts",
      traditional: "Bulk capacity depends on each provider's stock",
    },
    {
      area: "Configuration options",
      rentfoxxy: "Business, developer, workstation and MacBook categories, matched to roles",
      traditional: "The range of configurations varies by provider",
    },
    {
      area: "Support",
      rentfoxxy: "A support contact your team can reach throughout the rental",
      traditional: "Support channels and hours vary by provider",
    },
    {
      area: "Delivery coordination",
      rentfoxxy: "Delivery planned around your onboarding or project start date",
      traditional: "Delivery schedules vary by provider",
    },
    {
      area: "Maintenance policies",
      rentfoxxy: "Maintenance and replacement terms agreed in writing before you start",
      traditional: "Policies vary; review each provider's terms",
    },
    {
      area: "Scalability",
      rentfoxxy: "Add or return devices as your headcount changes, within your agreement",
      traditional: "Changes may need a revised agreement",
    },
  ],
};

export const homeSteps = {
  eyebrow: "How it works",
  title: "From requirement to delivery in four steps.",
  steps: [
    {
      title: "Share Your Requirements",
      description: "Tell us how many laptops you need, the configuration, the rental tenure and the delivery city.",
    },
    {
      title: "Receive Your Quotation",
      description: "We recommend suitable configurations and send a clear quotation with pricing, terms and timelines.",
    },
    {
      title: "Confirm Your Order",
      description: "Review the quotation, finalise the details with your account contact and confirm.",
    },
    {
      title: "Get Your Laptops Delivered",
      description: "Laptops are prepared to the agreed configuration and delivered to your office or team locations.",
    },
  ],
};

export const homeFinalCta = {
  title: "Let's Build the Right Technology Setup for Your Business.",
  description: "Share your requirement and our team will come back with a quotation that fits your teams, timelines and budget.",
  cta: "Request a Free Quote",
};
