Portfolio content

Page order: Hero → Work at CRED → Personal projects → Earlier experience → Skills → About → Contact

Rules for the agent: use this copy as written. Do not add metrics, claims or technologies. Lines marked TODO are for Bhupendra to answer; never show them on the site or fill them in.

1. Hero

Bhupendra Kumar Gehlot

Backend-leaning product engineer

I build lending products, integrations and internal platforms at CRED, mostly in TypeScript and Node.js. 2 years of experience.

Buttons: View work · Resume Links: GitHub · LinkedIn · Email Small line: Bengaluru · Open to relocation and remote

2. Work at CRED (most space)

Each case: title, one-line outcome, problem, what I owned, how it works, metrics.

Bankstack: internal lending operations platform

New downstream services exposed in 5–10 minutes instead of 4–5 days.

Problem: Each new downstream service took about 4–5 days to integrate, and screens were hardcoded.
Ownership: Sole engineer. I built and own it.
How it works: A configuration-driven gRPC-to-REST BFF. Screen IDs and proto details expose a new service. Backend-driven templates in DynamoDB let layout and copy change without a frontend redeploy.
Scale: 1 → 7 lending products across CRED, Newtap and VaTech; about 4 downstream services and 54+ APIs.
Covers: servicing, repayments, cancellations, foreclosures, liquidations.
Diagram: Screen → BFF (reads config and template) → gRPC services → REST response → renderer
TODO: Why config-driven over hand-written endpoints? What does it make harder (debugging, validation, typing)?

5–10 minutes covers exposing a service, not testing and production rollout.

Cash by CRED: lending journey

Lender logic stays on the backend; the client only renders.

Problem: Four lending partners, without lender-specific logic in the client.
Ownership: The lending journey across the Next.js client and Express middleware, from before launch.
How it works: Middleware orchestrates lender APIs and decides the next step through next_route, submit and poll. Also JWT authentication, feature flags and a reusable web SDK.
Metrics: 732K applications · about ₹79Cr cumulative disbursals · recent run rate about ₹1Cr/day · 4 lending partners
Diagram: Next.js renderer ↔ Express orchestrator ↔ lender APIs
TODO: How do you handle a slow or failed lender call? One trade-off of backend-controlled routing.
Mello: LLM-assisted email campaigns

Standard campaign creation went from 4–5 days to 30 minutes.

Problem: Product and marketing teams needed to run campaigns themselves.
Ownership: The UI, LLM template generation, rule-based design validation, review and retry flows; also worked on PostgreSQL and the send pipeline.
How it works: Generate template (LLM) → validate design (rules) → review / retry → send
Metrics: 80+ campaigns · 140+ templates
TODO: What did the LLM get wrong that made you add the rules?
More from CRED (short entries)
Flights: Built backend tooling for support-raised refunds and fixed multi-traveller refund calculations. Built server-side domestic round-trip pricing, and added a kill switch, segment gating and booking ownership checks to the free-cancellation add-on.
Gold loan fallback: A webview journey for users ineligible for unsecured lending, with one-tap lead generation and lender-led visit scheduling. Product outcomes: 354K pitched, 182K visits scheduled, 4,200 loans, ₹3.45Cr.
Account Aggregator: Owned the Finvu web flow that refreshes financial data and recalculates limits, with no backend contract changes. About 60K users have gone through it.
MCP skills: Built individual skills for Flights, Hotels and CS360, plus a central index skill, on the existing AI tooling.
3. Personal projects
Looma: Git-backed publishing platform (largest card)

Edits become pull requests, pass CI, and are merged by the backend.

Flow: Decap save → content branch/PR → GitHub Actions validation → backend merge → workflow callback → cache invalidation → publication confirmed
Also: guest and signed-in access, isolated content spaces, GitHub App auth, rotating refresh tokens in HttpOnly cookies, custom Decap proxy
Stack: React, TypeScript, Node.js, Express, GitHub Actions, Decap CMS
Links: Live · Frontend · Backend · Templates
Borrowly: loan marketplace simulation

Apply once and get offers from four fictional lenders.

Engineering: BullMQ workers for credit decisions, authenticated and idempotent webhooks, transactional offer acceptance, idempotent simulated payments
Stack: React, TypeScript, Express, PostgreSQL, Prisma, Redis, BullMQ
Links: Code
Label on site: "Simulation. No real lenders, bureau or payments."
Context: real-time team chat
Features: messaging and history, presence, typing indicators with expiry, and "Catch Me Up", which uses local heuristics (no LLM) to surface topics, active people and unanswered questions
Stack: React 19, TypeScript, Vite, Tailwind, Supabase Realtime
Links: Live · Code
4. Earlier experience
Software Engineering Intern, Freo: Self-serve text-to-SQL analytics across frontend, backend and LLM. Read-only execution, cached table data, filter-scoped schema context; about 40% less LLM context in measured usage.
Software Engineering Intern, HomeLane: Integrated an existing MobileNetV2/TFLite image-quality model into a camera overlay that blocks blurry or poorly framed photos; used by 5,000+ field workers.
5. Skills (plain grouped text, no bars)
Languages: TypeScript, JavaScript, SQL, C++, Java
Backend: Node.js, Express, REST, gRPC, BFF, webhooks, JWT
Data and queues: PostgreSQL, DynamoDB, Redis, BullMQ, Prisma
Frontend: React, Next.js, React Native, Zustand
Infrastructure: AWS, Docker, Jenkins, GitHub Actions, Kong
AI: LLM integration, context engineering, text-to-SQL, MCP skills
6. About

I like working close to the product problem: understand it, make the engineering calls, build it and ship it. At CRED that has meant lending journeys and internal platforms; outside work, I build my own products. I studied Chemical Engineering at NIT Raipur (2021–2025). I'm most interested in fintech, AI products, B2B SaaS and developer tools.

7. Contact

Hiring for a backend or product engineering role? Email me. bhupendragehlotatwork@gmail.com · GitHub · LinkedIn · Resume