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
  { id: "work", label: "Systems", href: "#work" },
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
  flowCaption: "Illustration · representative request flow",
  flowNodes: [
    { id: "client", label: "client", meta: "renderer" },
    { id: "bff", label: "BFF", meta: "config + orchestration" },
    { id: "services", label: "services", meta: "gRPC · lender APIs" },
  ],
} as const;

export interface JourneyItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  ref: string;
}

export const JOURNEY: JourneyItem[] = [
  {
    year: "2021",
    ref: "nit-raipur",
    title: "the beginning",
    subtitle: "NIT Raipur",
    description:
      "College is where I got hooked on problem-solving. The people around me were ambitious, and I wanted to build things that mattered.",
  },
  {
    year: "2024",
    ref: "homelane",
    title: "first real product",
    subtitle: "HomeLane intern",
    description:
      "My first taste of production engineering. I shipped mobile features and learned what it means to write code real users rely on.",
  },
  {
    year: "2024",
    ref: "freo",
    title: "thinking bigger",
    subtitle: "Freo intern",
    description:
      "I started thinking about whole systems and product ownership, and saw how small technical calls affect the business.",
  },
  {
    year: "2024",
    ref: "cred-intern",
    title: "entering the big leagues",
    subtitle: "CRED intern",
    description:
      "Fast execution, high standards, and strong ownership—solving real-world scale problems became part of everyday work.",
  },
  {
    year: "2025",
    ref: "graduation",
    title: "chapter complete",
    subtitle: "Graduation",
    description:
      "Degrees matter; people matter more. College left me with lifelong friends, mentors, lessons, and the mindset to keep pushing.",
  },
  {
    year: "2025",
    ref: "cred-swe",
    title: "owning systems",
    subtitle: "Software Engineer at CRED",
    description:
      "I own products end to end, across frontend, backend and architecture, and ship platforms that are used at scale.",
  },
  {
    year: "2026",
    ref: "next",
    title: "what's next?",
    subtitle: "building bigger things",
    description:
      "Fintech, AI products, B2B SaaS and developer tools. I want bigger problems and more ownership.",
  },
];

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  source: string;
}

export interface FlowDiagramData {
  ariaLabel: string;
  nodes: ArchitectureNode[];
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
      { label: "Exposure time", value: "5–10 min" },
      { label: "Lending products", value: "1 → 7" },
      { label: "Downstream services", value: "~4" },
      { label: "APIs", value: "54+" },
    ],
    covers: "Servicing, repayments, cancellations, foreclosures, liquidations.",
    note: "5–10 minutes covers exposing a service, not testing and production rollout. Across CRED, Newtap and VaTech.",
    diagram: {
      ariaLabel:
        "Bankstack flow: Screen to BFF (reads config and template) to gRPC services to REST response to renderer",
      connector: "arrow",
      nodes: [
        {
          id: "screen",
          label: "Screen",
          detail:
            "Identified by screen IDs instead of hardcoded per-service screens. Covers servicing, repayments, cancellations, foreclosures and liquidations.",
          source: "Bankstack · configuration input",
        },
        {
          id: "bff",
          label: "BFF (reads config and template)",
          detail:
            "Configuration-driven gRPC-to-REST BFF. Reads screen IDs, proto details and backend-driven templates stored in DynamoDB so layout and copy change without a frontend redeploy.",
          source: "Bankstack · sole-engineered platform",
        },
        {
          id: "grpc",
          label: "gRPC services",
          detail:
            "About 4 downstream services and 54+ APIs across 7 lending products (CRED, Newtap and VaTech). Exposing a new downstream service takes 5–10 minutes instead of 4–5 days.",
          source: "Bankstack · downstream layer",
        },
        {
          id: "rest",
          label: "REST response",
          detail:
            "The BFF translates gRPC service calls into REST responses shaped by the configured template.",
          source: "Bankstack · response translation",
        },
        {
          id: "renderer",
          label: "Renderer",
          detail:
            "Renders backend-driven templates from DynamoDB, allowing layout and copy updates without redeploying the frontend.",
          source: "Bankstack · UI layer",
        },
      ],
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
      { label: "Disbursals", value: "~₹79Cr" },
      { label: "Run rate", value: "~₹1Cr/day" },
      { label: "Lending partners", value: "4" },
    ],
    diagram: {
      ariaLabel:
        "Cash by CRED flow: Next.js renderer connected bidirectionally to Express orchestrator connected bidirectionally to lender APIs",
      connector: "bidirectional",
      nodes: [
        {
          id: "nextjs",
          label: "Next.js renderer",
          detail:
            "Client only renders screens returned by the backend, keeping lender-specific logic out of the client. Supported by a reusable web SDK.",
          source: "Cash by CRED · client",
        },
        {
          id: "express",
          label: "Express orchestrator",
          detail:
            "Owned across the Next.js client and Express middleware from before launch. Decides the next step through next_route, submit and poll, alongside JWT authentication and feature flags.",
          source: "Cash by CRED · middleware",
        },
        {
          id: "lenders",
          label: "Lender APIs",
          detail:
            "Four lending partners orchestrated behind the Express middleware. Outcomes: 732K applications, about ₹79Cr cumulative disbursals, recent run rate about ₹1Cr/day.",
          source: "Cash by CRED · partner integrations",
        },
      ],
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
      { label: "Creation time", value: "30 min" },
      { label: "Campaigns", value: "80+" },
      { label: "Templates", value: "140+" },
      { label: "Previous baseline", value: "4–5 days" },
    ],
    diagram: {
      ariaLabel:
        "Mello flow: Generate template (LLM) to validate design (rules) to review or retry to send",
      connector: "arrow",
      nodes: [
        {
          id: "generate",
          label: "Generate template (LLM)",
          detail:
            "LLM-assisted template generation so product and marketing teams can start standard campaigns themselves instead of waiting 4–5 days.",
          source: "Mello · generation step",
        },
        {
          id: "validate",
          label: "Validate design (rules)",
          detail:
            "Rule-based design validation checks generated email templates before they move forward.",
          source: "Mello · validation step",
        },
        {
          id: "review",
          label: "Review / retry",
          detail:
            "Owned review and retry flows in the UI so teams can inspect and regenerate templates before sending.",
          source: "Mello · human-in-the-loop step",
        },
        {
          id: "send",
          label: "Send",
          detail:
            "Also worked on PostgreSQL and the send pipeline. Shipped across 80+ campaigns and 140+ templates.",
          source: "Mello · delivery pipeline",
        },
      ],
    },
  },
];

export const MORE_CRED_WORK = [
  {
    title: "Flights",
    description:
      "Built backend tooling for support-raised refunds and fixed multi-traveller refund calculations. Built server-side domestic round-trip pricing, and added a kill switch, segment gating and booking ownership checks to the free-cancellation add-on.",
  },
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
      connector: "arrow",
      nodes: [
        {
          id: "decap-save",
          label: "Decap save",
          detail:
            "Edits are submitted through a custom Decap proxy supporting guest and signed-in access in isolated content spaces.",
          source: "Looma · step 1 of 7",
        },
        {
          id: "branch-pr",
          label: "Content branch / PR",
          detail:
            "Each save becomes a content branch and pull request using GitHub App auth.",
          source: "Looma · step 2 of 7",
        },
        {
          id: "ci-validate",
          label: "GitHub Actions validation",
          detail: "Pull requests run through GitHub Actions validation checks.",
          source: "Looma · step 3 of 7",
        },
        {
          id: "backend-merge",
          label: "Backend merge",
          detail:
            "Once CI passes, the Node.js/Express backend merges the pull request.",
          source: "Looma · step 4 of 7",
        },
        {
          id: "callback",
          label: "Workflow callback",
          detail:
            "A workflow callback notifies the backend after the merge workflow runs.",
          source: "Looma · step 5 of 7",
        },
        {
          id: "cache-invalidate",
          label: "Cache invalidation",
          detail:
            "Cache is invalidated so published content reflects the merged changes.",
          source: "Looma · step 6 of 7",
        },
        {
          id: "confirmed",
          label: "Publication confirmed",
          detail:
            "Publication is confirmed after validation, merge, callback and cache invalidation complete.",
          source: "Looma · step 7 of 7",
        },
      ],
    },
    links: [
      { label: "Live", href: "https://looma-cms.netlify.app/" },
      { label: "Frontend", href: "https://github.com/Bhupendra-Gehlot1/looma" },
      {
        label: "Backend",
        href: "https://github.com/Bhupendra-Gehlot1/looma-service",
      },
      {
        label: "Templates",
        href: "https://github.com/Bhupendra-Gehlot1/looma-templates",
      },
    ],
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
    links: [
      { label: "Code", href: "https://github.com/Bhupendra-Gehlot1/borrowly" },
    ],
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
    links: [
      { label: "Live", href: "https://get-context.netlify.app/" },
      { label: "Code", href: "https://github.com/Bhupendra-Gehlot1/context" },
    ],
  },
];

export const ABOUT_TEXT =
  "I like working close to the product problem: understand it, make the engineering calls, build it and ship it. At CRED that has meant lending journeys and internal platforms; outside work, I build my own products. I studied Chemical Engineering at NIT Raipur (2021–2025). I'm most interested in fintech, AI products, B2B SaaS and developer tools.";

export const CONTACT_PROMPT =
  "Hiring for a backend or product engineering role? Email me.";
