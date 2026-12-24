export const LINKS = {
  resume:
    "https://drive.google.com/file/d/1aQSlpACYNusfcLlkj4Qk2_s6RWyRZYEK/view?usp=sharing",
  email: "bhupendragehlotatwork@gmail.com",
  emailHref: "mailto:bhupendragehlotatwork@gmail.com",
  github: "https://github.com/Bhupendra-Gehlot1",
  linkedin: "https://linkedin.com/in/bhupendra--gehlot",
  instagram: "https://instagram.com/gehlot_bhupendra_",
  phone: "+91-7023063733",
  phoneHref: "tel:+917023063733",
} as const;

export const NAV_ITEMS = [
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const HERO = {
  name: "Bhupendra Kumar Gehlot",
  shortName: "Bhupendra Gehlot",
  role: "Backend-leaning product engineer",
  summary:
    "I build lending products, integrations and internal platforms at CRED, mostly in TypeScript and Node.js. 2 years of experience.",
  location: "Bengaluru · Open to relocation and remote",
  snapshot: [
    { label: "Current", value: "Software Engineer at CRED" },
    { label: "Focus", value: "Lending products, integrations, internal platforms" },
    { label: "Core stack", value: "TypeScript, Node.js, PostgreSQL, DynamoDB, gRPC" },
    { label: "Education", value: "NIT Raipur · Chemical Engineering (2021–2025)" },
  ],
} as const;

export interface JourneyItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export const JOURNEY: JourneyItem[] = [
  {
    year: "2021",
    title: "the beginning",
    subtitle: "NIT Raipur",
    description:
      "Curiosity turned into obsession. Surrounded by ambitious peers, I found problem-solving and the hunger to build things that matter.",
  },
  {
    year: "2024",
    title: "first real product",
    subtitle: "HomeLane intern",
    description:
      "My first taste of production engineering—shipping mobile features and learning what it means to write code real users rely on.",
  },
  {
    year: "2024",
    title: "thinking bigger",
    subtitle: "Freo intern",
    description:
      "Engineering stopped being just coding. I learned systems thinking, product ownership, and how small technical calls move the business.",
  },
  {
    year: "2024",
    title: "entering the big leagues",
    subtitle: "CRED intern",
    description:
      "Fast execution, high standards, and strong ownership—solving real-world scale problems became part of everyday work.",
  },
  {
    year: "2025",
    title: "chapter complete",
    subtitle: "Graduation",
    description:
      "Degrees matter; people matter more. College left me with lifelong friends, mentors, lessons, and the mindset to keep pushing.",
  },
  {
    year: "2025",
    title: "owning systems",
    subtitle: "Software Engineer at CRED",
    description:
      "Owning products end-to-end across frontend, backend, and architecture—shipping platforms and systems used at scale.",
  },
  {
    year: "2026",
    title: "what's next?",
    subtitle: "building bigger things",
    description:
      "Fintech, AI products, B2B SaaS, and developer tools. Bigger problems, stronger ownership—same mission to build things that matter.",
  },
];

export interface FlowDiagramData {
  ariaLabel: string;
  nodes: string[];
  connector: "arrow" | "bidirectional";
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  outcome: string;
  problem: string;
  ownership: string;
  howItWorks: string;
  metrics: { label: string; value: string }[];
  covers?: string;
  note?: string;
  diagram: FlowDiagramData;
}

export const CRED_CASE_STUDIES: CaseStudy[] = [
  {
    id: "bankstack",
    title: "Bankstack",
    subtitle: "Internal lending operations platform",
    outcome:
      "New downstream services exposed in 5–10 minutes instead of 4–5 days.",
    problem:
      "Each new downstream service took about 4–5 days to integrate, and screens were hardcoded.",
    ownership: "Sole engineer. I built and own it.",
    howItWorks:
      "A configuration-driven gRPC-to-REST BFF. Screen IDs and proto details expose a new service. Backend-driven templates in DynamoDB let layout and copy change without a frontend redeploy.",
    metrics: [
      { label: "Lending products", value: "1 → 7" },
      { label: "Downstream services", value: "~4" },
      { label: "APIs", value: "54+" },
      { label: "Across", value: "CRED, Newtap, VaTech" },
    ],
    covers: "Servicing, repayments, cancellations, foreclosures, liquidations.",
    note: "5–10 minutes covers exposing a service, not testing and production rollout.",
    diagram: {
      ariaLabel:
        "Bankstack flow: Screen to BFF (reads config and template) to gRPC services to REST response to renderer",
      nodes: [
        "Screen",
        "BFF (reads config and template)",
        "gRPC services",
        "REST response",
        "Renderer",
      ],
      connector: "arrow",
    },
  },
  {
    id: "cash-by-cred",
    title: "Cash by CRED",
    subtitle: "Lending journey",
    outcome: "Lender logic stays on the backend; the client only renders.",
    problem:
      "Four lending partners, without lender-specific logic in the client.",
    ownership:
      "The lending journey across the Next.js client and Express middleware, from before launch.",
    howItWorks:
      "Middleware orchestrates lender APIs and decides the next step through next_route, submit and poll. Also JWT authentication, feature flags and a reusable web SDK.",
    metrics: [
      { label: "Applications", value: "732K" },
      { label: "Cumulative disbursals", value: "~₹79Cr" },
      { label: "Recent run rate", value: "~₹1Cr/day" },
      { label: "Lending partners", value: "4" },
    ],
    diagram: {
      ariaLabel:
        "Cash by CRED flow: Next.js renderer connected bidirectionally to Express orchestrator connected bidirectionally to lender APIs",
      nodes: ["Next.js renderer", "Express orchestrator", "Lender APIs"],
      connector: "bidirectional",
    },
  },
  {
    id: "mello",
    title: "Mello",
    subtitle: "LLM-assisted email campaigns",
    outcome: "Standard campaign creation went from 4–5 days to 30 minutes.",
    problem: "Product and marketing teams needed to run campaigns themselves.",
    ownership:
      "The UI, LLM template generation, rule-based design validation, review and retry flows; also worked on PostgreSQL and the send pipeline.",
    howItWorks:
      "Generates an email template with an LLM, validates the design with rules, supports human review and retry, and sends through the campaign pipeline.",
    metrics: [
      { label: "Campaigns", value: "80+" },
      { label: "Templates", value: "140+" },
    ],
    diagram: {
      ariaLabel:
        "Mello flow: Generate template (LLM) to validate design (rules) to review or retry to send",
      nodes: [
        "Generate template (LLM)",
        "Validate design (rules)",
        "Review / retry",
        "Send",
      ],
      connector: "arrow",
    },
  },
];

export const MORE_CRED_WORK = [
  {
    title: "Gold loan fallback",
    description:
      "A webview journey for users ineligible for unsecured lending, with one-tap lead generation and lender-led visit scheduling.",
    metrics: "354K pitched · 182K visits scheduled · 4,200 loans · ₹3.45Cr",
  },
  {
    title: "Account Aggregator",
    description:
      "Owned the Finvu web flow that refreshes financial data and recalculates limits, with no backend contract changes.",
    metrics: "About 60K users have gone through it",
  },
  {
    title: "MCP skills",
    description:
      "Built individual skills for Flights, Hotels and CS360, plus a central index skill, on the existing AI tooling.",
  },
] as const;

export const EARLIER_EXPERIENCE = [
  {
    role: "Software Engineering Intern",
    company: "Freo",
    year: "2024",
    description:
      "Self-serve text-to-SQL analytics across frontend, backend and LLM. Read-only execution, cached table data, filter-scoped schema context; about 40% less LLM context in measured usage.",
  },
  {
    role: "Software Engineering Intern",
    company: "HomeLane",
    year: "2024",
    description:
      "Integrated an existing MobileNetV2/TFLite image-quality model into a camera overlay that blocks blurry or poorly framed photos; used by 5,000+ field workers.",
  },
] as const;

export const SKILL_GROUPS = [
  {
    group: "Languages",
    items: "TypeScript, JavaScript, SQL, C++, Java",
  },
  {
    group: "Backend",
    items: "Node.js, Express, REST, gRPC, BFF, webhooks, JWT",
  },
  {
    group: "Data and queues",
    items: "PostgreSQL, DynamoDB, Redis, BullMQ, Prisma",
  },
  {
    group: "Frontend",
    items: "React, Next.js, React Native, Zustand",
  },
  {
    group: "Infrastructure",
    items: "AWS, Docker, Jenkins, GitHub Actions, Kong",
  },
  {
    group: "AI",
    items: "LLM integration, context engineering, text-to-SQL, MCP skills",
  },
] as const;

export const EDUCATION = {
  institution: "NIT Raipur",
  degree: "Chemical Engineering",
  period: "2021–2025",
} as const;

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  featured?: boolean;
  label?: string;
  detailsLabel: string;
  details: string;
  stack: string;
  diagram?: FlowDiagramData;
  links?: ProjectLink[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "looma",
    title: "Looma",
    subtitle: "Git-backed publishing platform",
    summary:
      "Edits become pull requests, pass CI, and are merged by the backend.",
    featured: true,
    detailsLabel: "Also",
    details:
      "Guest and signed-in access, isolated content spaces, GitHub App auth, rotating refresh tokens in HttpOnly cookies, custom Decap proxy.",
    stack: "React, TypeScript, Node.js, Express, GitHub Actions, Decap CMS",
    diagram: {
      ariaLabel:
        "Looma publishing flow: Decap save to content branch/PR to GitHub Actions validation to backend merge to workflow callback to cache invalidation to publication confirmed",
      nodes: [
        "Decap save",
        "Content branch / PR",
        "GitHub Actions validation",
        "Backend merge",
        "Workflow callback",
        "Cache invalidation",
        "Publication confirmed",
      ],
      connector: "arrow",
    },
  },
  {
    id: "borrowly",
    title: "Borrowly",
    subtitle: "Loan marketplace simulation",
    summary: "Apply once and get offers from four fictional lenders.",
    label: "Simulation. No real lenders, bureau or payments.",
    detailsLabel: "Engineering",
    details:
      "BullMQ workers for credit decisions, authenticated and idempotent webhooks, transactional offer acceptance, idempotent simulated payments.",
    stack: "React, TypeScript, Express, PostgreSQL, Prisma, Redis, BullMQ",
  },
  {
    id: "context",
    title: "Context",
    subtitle: "Real-time team chat",
    summary:
      "Messaging, presence, and local-heuristic catch-up summaries for fast-moving teams.",
    detailsLabel: "Features",
    details:
      'Messaging and history, presence, typing indicators with expiry, and "Catch Me Up", which uses local heuristics (no LLM) to surface topics, active people and unanswered questions.',
    stack: "React 19, TypeScript, Vite, Tailwind, Supabase Realtime",
  },
];

export const ABOUT_TEXT =
  "I like working close to the product problem: understand it, make the engineering calls, build it and ship it. At CRED that has meant lending journeys and internal platforms; outside work, I build my own products. I studied Chemical Engineering at NIT Raipur (2021–2025). I'm most interested in fintech, AI products, B2B SaaS and developer tools.";

export const CONTACT_PROMPT =
  "Hiring for a backend or product engineering role? Email me.";
