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

/** Home page — rental solutions overview card */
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
] as const;
