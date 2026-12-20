import type { IconName } from "@/components/ui/Icon";

/* ───────────────────────── Hero trust indicators ───────────────────────── */
export const trustIndicators: { icon: IconName; label: string }[] = [
  { icon: "repeat", label: "Flexible Rental Plans" },
  { icon: "badgeCheck", label: "Business-Ready Laptops" },
  { icon: "headphones", label: "Dedicated Support" },
  { icon: "trendingUp", label: "Scalable IT Solutions" },
];

/* ───────────────────────── Business impact ───────────────────────── */
export const businessImpact: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "piggyBank",
    title: "Reduce Capital Expenditure",
    description:
      "Avoid large upfront investments in laptop infrastructure and keep working capital available for hiring, sales and growth.",
  },
  {
    icon: "users",
    title: "Scale Your Workforce Faster",
    description:
      "Arrange laptops for new employees, projects and growing teams without waiting on a lengthy purchase cycle.",
  },
  {
    icon: "handshake",
    title: "Simplify IT Procurement",
    description:
      "Get rental and purchase solutions from one business partner — one conversation, one quotation, one point of contact.",
  },
  {
    icon: "wrench",
    title: "Reduce IT Management Workload",
    description:
      "Get support with agreed maintenance and device management services so your IT team can focus on higher-value work.",
  },
  {
    icon: "cpu",
    title: "Stay Technology Ready",
    description:
      "Choose configurations suited to your team's changing requirements instead of being stuck with hardware bought years ago.",
  },
  {
    icon: "zap",
    title: "Improve Business Agility",
    description:
      "Support temporary projects, new offices and remote teams with laptop capacity that moves at the speed of your business.",
  },
];

/* ───────────────────────── Why Supply India ───────────────────────── */
export const whyChoose: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "layers",
    title: "Rent, buy — or both",
    description: "One partner for laptop rental and laptop sales, so you can mix ownership and rental by team or project.",
  },
  {
    icon: "settings",
    title: "Configured for real work",
    description: "Business, developer, workstation and MacBook categories matched to roles — not a one-size-fits-all fleet.",
  },
  {
    icon: "boxes",
    title: "Built for bulk",
    description: "Quantity-based planning for onboarding batches, new offices and project rollouts.",
  },
  {
    icon: "truck",
    title: "Coordinated delivery",
    description: "Delivery planned around your start date, so laptops arrive when your people do.",
  },
  {
    icon: "headphones",
    title: "Support you can reach",
    description: "A dedicated point of contact for questions, replacements and changes during your term.",
  },
  {
    icon: "file",
    title: "Transparent quotations",
    description: "Configuration, tenure, terms and pricing laid out clearly before you commit.",
  },
];

/* ───────────────────────── How it works ───────────────────────── */
export const howItWorks: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "clipboard",
    title: "Share Your Requirements",
    description:
      "Tell us the number of laptops, preferred configuration, rental tenure or purchase need, and your delivery location.",
  },
  {
    icon: "file",
    title: "Receive a Customized Quotation",
    description:
      "Our team recommends suitable configurations and sends a clear quotation with pricing, terms and timelines.",
  },
  {
    icon: "badgeCheck",
    title: "Confirm Your Requirement",
    description:
      "Review the quotation, finalise the details with your account contact and confirm the order.",
  },
  {
    icon: "truck",
    title: "Get Your Laptops Delivered",
    description:
      "Laptops are prepared to the agreed configuration and delivered to your office or team locations.",
  },
];

/* ───────────────────────── About ───────────────────────── */
/**
 * About-us copy. Replace with verified company history (founding year,
 * founders, locations) once confirmed — nothing below states such facts.
 */
export const about = {
  intro:
    "Supply India helps businesses get the laptops they need — on rent, on purchase, or a combination of both. We work with startups, enterprises, IT companies, educational institutions and corporate teams that want reliable technology without the cost and complexity of managing it alone.",
  introSecondary:
    "Instead of pushing a fixed package, we start with how your teams actually work: how many people need devices, what they run every day, how long you need the laptops and how your budget is structured. Then we put together a quotation that fits.",
  vision:
    "To make business-grade technology accessible to every organisation in India — so that no team is held back by the cost, availability or management of laptops.",
  mission:
    "To give businesses flexible, transparent laptop rental and purchase solutions, backed by responsive support, so they can scale their workforce and projects with confidence.",
  approach: [
    { icon: "target" as IconName, title: "Requirement first", description: "We understand roles, workloads and timelines before recommending a single model." },
    { icon: "scale" as IconName, title: "Honest guidance", description: "If buying makes more sense than renting for your case, we'll tell you." },
    { icon: "file" as IconName, title: "Clear terms", description: "Tenure, configuration, support and replacement terms are agreed in writing upfront." },
    { icon: "handshake" as IconName, title: "Long-term partnership", description: "We aim to be the partner you call every time your team grows or changes." },
  ],
};

/* ───────────────────────── Testimonials ───────────────────────── */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Must be true — only real, permission-approved testimonials are rendered. */
  verified: boolean;
};

/**
 * Leave empty until you have real customer testimonials with permission to
 * publish. The section is hidden automatically while this list is empty.
 */
export const testimonials: Testimonial[] = [];

/** Client logos (files in /public/clients). Hidden while empty. */
export const clientLogos: { name: string; src: string }[] = [];
