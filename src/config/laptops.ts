/**
 * Laptop categories.
 *
 * These describe the TYPES of laptops Supply India can arrange — not live stock
 * and not prices. Specifications are typical configuration ranges; exact
 * models, availability and pricing are confirmed in each quotation.
 *
 * To use real product photography, add a file to /public/images/laptops and set
 * `image`. Until then a built-in illustration is rendered.
 *
 * NOTE: Product schema is intentionally NOT emitted for these categories,
 * because they are not individual product listings with genuine prices.
 */

export type Availability = "rent" | "buy";

export type UseCaseTag =
  | "Office & Operations"
  | "Engineering"
  | "Design & Media"
  | "Leadership"
  | "Data & Analytics"
  | "Training & Events";

export type LaptopCategory = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Path under /public, e.g. "/images/laptops/business.webp". Empty = illustration. */
  image: string;
  imageAlt: string;
  illustration: "business" | "premium" | "performance" | "developer" | "workstation" | "macbook";
  specs: { label: string; value: string }[];
  useCases: string[];
  tags: UseCaseTag[];
  availability: Availability[];
};

export const useCaseTags: UseCaseTag[] = [
  "Office & Operations",
  "Engineering",
  "Design & Media",
  "Data & Analytics",
  "Leadership",
  "Training & Events",
];

export const laptopCategories: LaptopCategory[] = [
  {
    id: "business",
    name: "Business Laptops",
    tagline: "Reliable everyday machines for productive teams",
    description:
      "Dependable laptops for email, documents, spreadsheets, CRM, video calls and browser-based tools. The right default for most office, sales, support and operations roles.",
    image: "/images/laptops/business.svg",
    imageAlt: "Business laptop for office and operations teams",
    illustration: "business",
    specs: [
      { label: "Processor", value: "Intel Core i3 / i5 or AMD Ryzen 3 / 5 class" },
      { label: "Memory", value: "8 GB – 16 GB RAM" },
      { label: "Storage", value: "256 GB – 512 GB SSD" },
      { label: "Display", value: '14" – 15.6" Full HD' },
      { label: "OS", value: "Windows (Pro on request)" },
    ],
    useCases: ["Office & admin teams", "Sales & customer support", "BPO process floors", "Training batches"],
    tags: ["Office & Operations", "Training & Events"],
    availability: ["rent", "buy"],
  },
  {
    id: "premium",
    name: "Premium Laptops",
    tagline: "Thin, light and polished for client-facing roles",
    description:
      "Lightweight, premium-build laptops with excellent displays and battery life — for leadership, consultants and anyone who presents, travels or represents your brand.",
    image: "/images/laptops/premium.svg",
    imageAlt: "Premium ultrabook laptop for executives and consultants",
    illustration: "premium",
    specs: [
      { label: "Processor", value: "Intel Core i5 / i7 / Ultra or AMD Ryzen 7 class" },
      { label: "Memory", value: "16 GB – 32 GB RAM" },
      { label: "Storage", value: "512 GB – 1 TB SSD" },
      { label: "Display", value: '13" – 14" FHD+ / high-resolution' },
      { label: "Build", value: "Slim, lightweight chassis" },
    ],
    useCases: ["Leadership & CXOs", "Consultants & travelling staff", "Client presentations", "Sales leaders"],
    tags: ["Leadership"],
    availability: ["rent", "buy"],
  },
  {
    id: "performance",
    name: "Performance Laptops",
    tagline: "Extra headroom for heavy multitasking",
    description:
      "Higher-end processors, more memory and dedicated graphics options for analysts, designers and power users who run demanding applications side by side.",
    image: "/images/laptops/performance.svg",
    imageAlt: "High-performance laptop for analytics and creative work",
    illustration: "performance",
    specs: [
      { label: "Processor", value: "Intel Core i7 / i9 or AMD Ryzen 7 / 9 class" },
      { label: "Memory", value: "16 GB – 32 GB RAM" },
      { label: "Storage", value: "512 GB – 1 TB SSD" },
      { label: "Graphics", value: "Dedicated GPU options" },
      { label: "Display", value: '15.6" – 16" FHD / QHD' },
    ],
    useCases: ["Data analysts", "Design & video teams", "Heavy multitaskers", "Technical workshops"],
    tags: ["Data & Analytics", "Design & Media", "Training & Events"],
    availability: ["rent", "buy"],
  },
  {
    id: "developer",
    name: "Developer Laptops",
    tagline: "Configured for code, containers and builds",
    description:
      "Laptops with the memory, fast storage and processing power that modern development needs — IDEs, local servers, containers, emulators and compile-heavy workflows.",
    image: "/images/laptops/developer.svg",
    imageAlt: "Developer laptop for software engineering teams",
    illustration: "developer",
    specs: [
      { label: "Processor", value: "Intel Core i5 / i7 or AMD Ryzen 5 / 7 class" },
      { label: "Memory", value: "16 GB – 32 GB RAM" },
      { label: "Storage", value: "512 GB – 1 TB NVMe SSD" },
      { label: "Display", value: '14" – 16" FHD / QHD' },
      { label: "OS", value: "Windows or Linux-ready" },
    ],
    useCases: ["Software engineers", "QA & DevOps teams", "Coding bootcamps & labs", "Hackathons"],
    tags: ["Engineering", "Training & Events"],
    availability: ["rent", "buy"],
  },
  {
    id: "workstation",
    name: "Workstation Laptops",
    tagline: "Mobile workstations for professional workloads",
    description:
      "Workstation-class laptops with professional graphics options for CAD, 3D, simulation, GIS and engineering software — when standard laptops are not enough.",
    image: "/images/laptops/workstation.svg",
    imageAlt: "Mobile workstation laptop for CAD and engineering",
    illustration: "workstation",
    specs: [
      { label: "Processor", value: "Intel Core i7 / i9 / Xeon or AMD Ryzen 9 class" },
      { label: "Memory", value: "32 GB – 64 GB RAM" },
      { label: "Storage", value: "1 TB+ NVMe SSD" },
      { label: "Graphics", value: "Professional / dedicated GPU options" },
      { label: "Display", value: '15.6" – 17" high-resolution' },
    ],
    useCases: ["CAD & architecture", "3D, VFX & rendering", "Engineering simulation", "Data science"],
    tags: ["Engineering", "Design & Media", "Data & Analytics"],
    availability: ["rent", "buy"],
  },
  {
    id: "macbook",
    name: "MacBooks",
    tagline: "MacBook rental for business and creative teams",
    description:
      "MacBook Air and MacBook Pro options for iOS and macOS developers, designers, content teams and organisations standardised on Apple.",
    image: "/images/laptops/macbook.svg",
    imageAlt: "MacBook for business teams",
    illustration: "macbook",
    specs: [
      { label: "Chip", value: "Apple silicon (M-series)" },
      { label: "Memory", value: "8 GB – 36 GB unified memory" },
      { label: "Storage", value: "256 GB – 1 TB SSD" },
      { label: "Models", value: "MacBook Air / MacBook Pro" },
      { label: "OS", value: "macOS" },
    ],
    useCases: ["iOS & macOS developers", "Designers & creative teams", "Leadership", "Content & marketing"],
    tags: ["Engineering", "Design & Media", "Leadership"],
    availability: ["rent", "buy"],
  },
];

export const getCategory = (id: string) => laptopCategories.find((c) => c.id === id);
