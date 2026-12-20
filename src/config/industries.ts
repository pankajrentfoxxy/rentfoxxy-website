import type { IconName } from "@/components/ui/Icon";

export type Industry = {
  id: string;
  icon: IconName;
  name: string;
  short: string;
  challenge: string;
  howWeHelp: string[];
  recommended: string[];
};

export const industries: Industry[] = [
  {
    id: "it-software",
    icon: "code",
    name: "IT & Software Companies",
    short: "Developer-grade laptops for engineering teams, client projects and rapid hiring.",
    challenge:
      "Software teams grow in bursts — a new client project, a fresh hiring round, a new delivery centre. Buying high-spec machines every time ties up capital, and idle laptops pile up when projects end.",
    howWeHelp: [
      "Laptop rental for IT companies sized to each project or hiring wave",
      "Developer and performance configurations with the RAM and processing power modern toolchains need",
      "MacBook rental for business teams building for Apple platforms",
      "Return or swap devices as projects close and new ones start",
    ],
    recommended: ["developer", "performance", "macbook"],
  },
  {
    id: "startups",
    icon: "rocket",
    name: "Startups",
    short: "Preserve runway with laptop rental for startups that scales with every hire.",
    challenge:
      "Early-stage companies need to look and work like established businesses while protecting every rupee of runway. A large upfront laptop purchase competes directly with hiring and marketing.",
    howWeHelp: [
      "Low upfront cost with predictable monthly rentals",
      "Add laptops as you hire — no minimum fleet size to start conversations",
      "Mix of business and developer configurations for small, multi-role teams",
      "Option to purchase later as the company matures",
    ],
    recommended: ["business", "developer", "macbook"],
  },
  {
    id: "enterprises",
    icon: "building",
    name: "Corporate Enterprises",
    short: "Structured corporate laptop rental and procurement for large, distributed teams.",
    challenge:
      "Enterprises manage hundreds of devices across departments and locations. Standardisation, documentation and clear accountability matter as much as the hardware itself.",
    howWeHelp: [
      "Standardised configurations by department or role",
      "Bulk laptop rental and bulk laptop purchase under one partner",
      "Consolidated quotations and documentation for procurement",
      "A dedicated point of contact for your account",
    ],
    recommended: ["business", "premium", "workstation"],
  },
  {
    id: "bpo-kpo",
    icon: "headphones",
    name: "BPO & KPO",
    short: "Bulk laptops for process launches, seasonal ramps and new delivery floors.",
    challenge:
      "Process launches and client ramp-ups can mean seating dozens or hundreds of agents at short notice, often for a defined contract period. Capacity needs to flex with client volumes.",
    howWeHelp: [
      "Bulk laptop rental planned around go-live dates",
      "Uniform configurations that simplify imaging and security setup",
      "Scale device counts up or down with process volumes",
      "Laptop on rent for companies running fixed-tenure client contracts",
    ],
    recommended: ["business"],
  },
  {
    id: "education",
    icon: "graduation",
    name: "Educational Institutions",
    short: "Laptops for labs, faculty, examinations and training programmes.",
    challenge:
      "Schools, colleges and training institutes need devices for labs, online examinations, faculty and short programmes — often on academic-calendar timelines and tight budgets.",
    howWeHelp: [
      "Short-term rental for examinations, admissions and events",
      "Semester or academic-year rental for labs and faculty",
      "Purchase options for permanent infrastructure",
      "Configurations suited to coursework, coding labs or design work",
    ],
    recommended: ["business", "developer", "performance"],
  },
  {
    id: "staffing",
    icon: "users",
    name: "Staffing & Recruitment Companies",
    short: "Laptops for deployed contractors, matched to each client engagement.",
    challenge:
      "Staffing firms deploy professionals to client sites and projects of varying lengths. Equipping each contractor quickly — and recovering devices when engagements end — is operationally demanding.",
    howWeHelp: [
      "Laptop rental for employees deployed on client engagements",
      "Tenures aligned to contract durations",
      "Configurations matched to each role, from business to developer",
      "Easy scaling as placements start and end",
    ],
    recommended: ["business", "developer"],
  },
  {
    id: "events-training",
    icon: "presentation",
    name: "Events & Training Companies",
    short: "Short-term laptop rental for conferences, workshops and corporate trainings.",
    challenge:
      "Events, hackathons, certification programmes and corporate trainings need a batch of identical, ready-to-use laptops for a few days — and nobody wants to own them afterwards.",
    howWeHelp: [
      "Short-term and bulk laptop rental for a fixed event window",
      "Identical configurations for consistent participant experience",
      "Delivery and pickup coordinated around event schedules",
      "Performance and developer laptops for technical workshops",
    ],
    recommended: ["business", "developer", "performance"],
  },
];
