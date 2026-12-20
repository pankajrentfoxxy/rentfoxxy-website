import type { IconName } from "@/components/ui/Icon";

export type Solution = {
  id: string;
  icon: IconName;
  title: string;
  summary: string;
  points: string[];
  idealFor: string;
};

/** Laptop rental solutions — /laptop-rental */
export const rentalSolutions: Solution[] = [
  {
    id: "short-term",
    icon: "timer",
    title: "Short-Term Laptop Rental",
    summary:
      "Laptops for days, weeks or a few months — for audits, trainings, events, exams, client pilots or a sudden spike in workload. You get working devices for exactly as long as the work lasts.",
    points: [
      "Flexible tenure based on your requirement",
      "Configured and ready for use on delivery",
      "No long-term commitment or ownership burden",
    ],
    idealFor: "Events, trainings, audits, temporary staff",
  },
  {
    id: "long-term",
    icon: "calendar",
    title: "Long-Term Laptop Rental",
    summary:
      "Equip your workforce for a year or more with predictable monthly rentals instead of a large one-time purchase. Ideal when you want modern devices without locking capital into depreciating hardware.",
    points: [
      "Predictable monthly expense for budgeting",
      "Replacement and upgrade options as per agreed terms",
      "Preserve working capital for growth",
    ],
    idealFor: "Growing teams, permanent staff, branch offices",
  },
  {
    id: "corporate",
    icon: "building",
    title: "Corporate Laptop Rental",
    summary:
      "A structured laptop rental programme for companies — standardised configurations, consolidated billing and a single point of contact who understands your organisation's IT policies.",
    points: [
      "Standardised configurations across departments",
      "Consolidated documentation and invoicing",
      "Dedicated coordination for your account",
    ],
    idealFor: "Enterprises, mid-size companies, MNC offices in India",
  },
  {
    id: "bulk",
    icon: "boxes",
    title: "Bulk Laptop Rental",
    summary:
      "Need 25, 100 or more laptops at once? Share the quantity, configuration and timeline, and we plan availability, preparation and delivery around your deployment date.",
    points: [
      "Quantity-based quotations",
      "Uniform specifications across the batch",
      "Planned, phased or single-batch delivery",
    ],
    idealFor: "BPOs, large projects, training batches",
  },
  {
    id: "onboarding",
    icon: "userPlus",
    title: "Employee Onboarding Laptop Rental",
    summary:
      "Give new hires a ready-to-work laptop on day one. Rent laptops as you hire and return them as roles change, so your device count always matches your headcount.",
    points: [
      "Scale device count with hiring",
      "Consistent setup for every new employee",
      "Easy returns when headcount changes",
    ],
    idealFor: "Startups, staffing firms, fast-hiring teams",
  },
  {
    id: "project",
    icon: "folder",
    title: "Project-Based Laptop Rental",
    summary:
      "Client projects, implementations and fixed-duration contracts often need extra machines for a defined period. Rent for the length of the project and avoid owning idle hardware once it ends.",
    points: [
      "Tenure aligned to project timelines",
      "Configurations matched to project workloads",
      "Extend or return as the project evolves",
    ],
    idealFor: "IT services, consulting, implementation teams",
  },
  {
    id: "scaling",
    icon: "network",
    title: "IT Infrastructure Scaling",
    summary:
      "Opening a new office, launching a new process or supporting a remote team? Add laptop capacity quickly and scale it down later — without a new capital expenditure cycle every time.",
    points: [
      "Add capacity for new offices and teams",
      "Support remote and hybrid workforces",
      "Scale up or down as business needs change",
    ],
    idealFor: "Expanding companies, remote-first teams",
  },
];

/** Laptop sales solutions — /laptop-sales */
export const salesSolutions: Solution[] = [
  {
    id: "new-refurbished",
    icon: "package",
    title: "New & Refurbished Laptops",
    summary:
      "Purchase business laptops in the condition that suits your budget and use case. Availability of new and refurbished options depends on the model and category — we confirm the exact condition, warranty and specifications in your quotation.",
    points: [
      "Condition and warranty stated clearly in every quote",
      "Options across budgets and use cases",
      "Only categories we can genuinely supply",
    ],
    idealFor: "Businesses wanting ownership at the right price point",
  },
  {
    id: "corporate",
    icon: "briefcase",
    title: "Corporate Laptop Procurement",
    summary:
      "We help procurement and IT teams source laptops that match internal standards — from requirement discussion and model shortlisting to quotation, documentation and delivery.",
    points: [
      "Requirement-led model recommendations",
      "Clear quotation and invoice documentation",
      "Single point of contact through the process",
    ],
    idealFor: "Procurement, admin and IT teams",
  },
  {
    id: "bulk",
    icon: "boxes",
    title: "Bulk Laptop Purchase",
    summary:
      "Buying laptops for a whole team, department or new office? Get a consolidated quotation for bulk laptop purchase with uniform configurations and coordinated delivery.",
    points: [
      "Volume-based quotations",
      "Uniform batches for easier IT management",
      "Coordinated delivery to one or more locations",
    ],
    idealFor: "New offices, department refreshes, institutions",
  },
  {
    id: "configurations",
    icon: "settings",
    title: "Business Laptop Configurations",
    summary:
      "Choose processor, memory, storage and operating system based on how your team works — so finance teams aren't overpaying for workstation power and engineers aren't held back by entry-level machines.",
    points: [
      "Role-based configuration guidance",
      "Processor, RAM, storage and OS options",
      "Windows and macOS platforms",
    ],
    idealFor: "Teams with mixed roles and workloads",
  },
  {
    id: "support",
    icon: "headphones",
    title: "Laptop Procurement Support",
    summary:
      "Not sure whether to rent or buy, or which models fit your budget? Talk to our team before you commit. We'll walk through your options and put them side by side in a clear quotation.",
    points: [
      "Rent vs buy guidance for your scenario",
      "Side-by-side option comparison",
      "Help with documentation for approvals",
    ],
    idealFor: "First-time buyers and budget approvals",
  },
];

/** Home page — "Rental and sales solutions" overview cards */
export const homeSolutions = [
  {
    href: "/laptop-rental",
    eyebrow: "Laptop Rental",
    title: "Rent laptops for every team, project and timeline",
    description:
      "Short-term, long-term, corporate and bulk laptop rental plans with business-ready configurations and predictable monthly costs.",
    bullets: ["Short & long-term plans", "Bulk & corporate rental", "Onboarding & project laptops"],
    cta: "Explore Laptop Rental",
  },
  {
    href: "/laptop-sales",
    eyebrow: "Laptop Sales",
    title: "Buy business laptops with expert procurement support",
    description:
      "Corporate and bulk laptop purchase with configurations matched to your team, clear quotations and coordinated delivery.",
    bullets: ["Corporate procurement", "Bulk laptop purchase", "Role-based configurations"],
    cta: "Explore Laptop Sales",
  },
] as const;
