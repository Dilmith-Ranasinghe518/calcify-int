/**
 * Single source of truth for site copy. Edit here, not in components.
 *
 * Honesty rule: Calcify has no published clients yet, so nothing here claims
 * a track record — no client names, delivered-project counts, user numbers or
 * certifications. The figures in `facts` describe what we offer, and `work`
 * describes the kinds of platform we build, labelled as concepts. When real,
 * cleared case studies exist, they replace the concepts here.
 */

export type NavLink = { label: string; href: string };

export const nav = {
  links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  cta: { label: "Start a Project", href: "/contact" },
};

export const brand = {
  name: "Calcify International",
  short: "Calcify",
  location: "Colombo, Sri Lanka",
  timezone: "Asia/Colombo (UTC+5:30)",
  phone: "+94 71 717 0333",
  whatsapp: "https://wa.me/94717170333",
  email: "hello@calcifyint.com",
  facebook: "https://www.facebook.com/1479495541909507",
};

/** Official profiles: linked in the footer and listed as `sameAs` in the Organization schema. */
export const socials = [{ label: "Facebook", href: brand.facebook }];

/** Offer facts, not track record — each one is true of every engagement. */
export type Fact = { value: string; label: string };

export const facts: Fact[] = [
  { value: "9", label: "Disciplines under one roof" },
  { value: "3", label: "Clouds: AWS · Azure · GCP" },
  { value: "14", label: "Days per sprint, demoed to you" },
  { value: "2", label: "Mobile platforms: iOS & Android" },
];

export type FaqItem = { question: string; answer: string };

export type ProcessStep = {
  name: string;
  time: string;
  body: string;
  artifact: string;
};

export const processSteps: ProcessStep[] = [
  {
    name: "Discover",
    time: "Week 1",
    body: "Workshops with your team to map the workflows, the users and the numbers that matter.",
    artifact: "discovery-notes.md",
  },
  {
    name: "Architect",
    time: "Weeks 2–3",
    body: "Data model, integrations and screen blueprints — agreed before a line of production code.",
    artifact: "architecture.svg",
  },
  {
    name: "Build",
    time: "Two-week sprints",
    body: "Working software every sprint, demoed to you, with tests and code review on every change.",
    artifact: "sprint-12.diff",
  },
  {
    name: "Launch",
    time: "Release day",
    body: "Zero-downtime release, data migration and hands-on training for the people who will use it.",
    artifact: "release v1.0.0",
  },
  {
    name: "Scale",
    time: "Ongoing",
    body: "Monitoring, support and a living roadmap — we stay on to make it better every month.",
    artifact: "status: healthy",
  },
];

export const contactSteps: { title: string; body: string }[] = [
  {
    title: "You tell us the problem",
    body: "A few lines is plenty — what you want to change and why now.",
  },
  {
    title: "We set up a short call",
    body: "We ask the awkward questions early, so the plan is real.",
  },
  {
    title: "You get a plan and a quote",
    body: "Scope, timeline, team and price — in writing, no obligation.",
  },
];

export type ServiceComparison = {
  title: string;
  intro: string;
  columns: [string, string, string];
  rows: [string, string, string][];
};

export type Service = {
  title: string;
  /** Optional shorter title for <title> tags so SERP snippets stay <= 60 chars. */
  seoName?: string;
  body: string;
  slug: string;
  path: `/services/${string}`;
  description: string;
  /** Direct definitional statement used on the page and in /llms.txt. */
  summary: string;
  approach: string;
  capabilities: { title: string; body: string }[];
  stack: string[];
  deliverables: string[];
  comparison: ServiceComparison;
  faqs: FaqItem[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "erp",
    seoName: "ERP Systems",
    path: "/services/erp-development",
    title: "ERP System Development",
    body: "End-to-end enterprise resource planning tailored to complex business workflows. We streamline operations, finance, HR and supply chain with custom ERP platforms designed around how your organisation actually works.",
    description:
      "Custom ERP development in Colombo, Sri Lanka & worldwide. Plan finance, inventory, HR and approval workflows with Calcify International. Start a project.",
    summary:
      "Calcify International designs and builds custom ERP systems in Colombo, Sri Lanka for businesses locally and worldwide — unifying operations, inventory, finance, HR and approvals without forcing teams into rigid templates.",
    approach:
      "We start by tracing a real transaction across departments, such as a purchase request through approval, receipt and reconciliation. That shows where data gets re-entered and where controls matter. From there we can scope the first module, decide which tools should stay and plan how to migrate and validate records before rollout.",
    capabilities: [
      {
        title: "Operations and inventory",
        body: "Connect purchasing, stock movements and order workflows so teams can trace what happened and who approved it.",
      },
      {
        title: "Finance and approvals",
        body: "Design permissions, approval rules and reports around your accounting controls and handoffs.",
      },
      {
        title: "Integration and migration",
        body: "Map existing records, connect systems that still serve the business and verify migrated data before cutover.",
      },
    ],
    stack: ["Next.js", "Node.js", "Kotlin", "PostgreSQL", "SAP / Odoo integration"],
    deliverables: [
      "Cross-department workflow map and data model",
      "Role-based permissions and approval rules matrix",
      "Data migration scripts with pre-cutover validation checks",
      "Tested production modules with operator training",
    ],
    comparison: {
      title: "Custom ERP vs. off-the-shelf ERP",
      intro: "How teams decide between building a tailored ERP module and configuring a packaged suite.",
      columns: ["Dimension", "Custom ERP (Calcify)", "Off-the-shelf ERP"],
      rows: [
        [
          "Workflow fit",
          "Built around your exact approvals, pricing rules and handoffs",
          "Teams adapt processes or maintain spreadsheets around gaps",
        ],
        [
          "Legacy integrations",
          "Direct APIs and phased bridges to systems you keep",
          "Often constrained by connector add-ons or rigid schemas",
        ],
        [
          "Cost structure",
          "Scoped engineering investment with no per-seat licensing",
          "Recurring per-user licences plus customisation retainers",
        ],
        [
          "Rollout pace",
          "First module scoped and shipped in 14-day sprint increments",
          "Full-suite configuration cycles before teams see value",
        ],
      ],
    },
    faqs: [
      {
        question: "Can we replace one ERP module first instead of the whole system?",
        answer:
          "Yes. We usually trace one core workflow—such as purchasing, inventory or order approvals—and scope the first module around it, connecting to accounting or legacy tools that still work well.",
      },
      {
        question: "How do you handle data migration from spreadsheets or legacy software?",
        answer:
          "We map existing records early, write repeatable import and reconciliation scripts, and validate balances and edge cases with your team before cutover so teams do not lose historical audit trails.",
      },
      {
        question: "Do you build ERP systems only for Sri Lankan companies?",
        answer:
          "No. Our engineering team is based in Colombo, Sri Lanka (UTC+5:30) and builds ERP platforms for organisations in Sri Lanka as well as international teams across APAC, the UK, Europe and North America.",
      },
    ],
    related: ["transformation", "data"],
  },
  {
    slug: "web",
    path: "/services/web-development",
    title: "Web Development",
    body: "High-performance web applications and enterprise portals built with modern technology. From React front ends to full-stack Next.js platforms, we build for scale from day one.",
    description:
      "Custom web application and portal development in Colombo, Sri Lanka & worldwide using React and Next.js. Build scalable software with Calcify International.",
    summary:
      "Calcify International engineers fast, accessible web applications, customer portals and internal tools in Colombo, Sri Lanka for clients worldwide, pairing React and Next.js front ends with tested APIs and data models.",
    approach:
      "We map what each user needs to do, how they sign in and what data they should see. We can prototype the workflow early, then design the application around real permissions, backend integrations and expected traffic. Performance, keyboard access and error handling are part of the build.",
    capabilities: [
      {
        title: "Customer and partner portals",
        body: "Give users a place to complete requests, view account information and follow the progress of their work.",
      },
      {
        title: "Internal web applications",
        body: "Bring approvals, reporting and daily tasks into a responsive application that connects to the right systems.",
      },
      {
        title: "Full-stack development",
        body: "Design the interface, APIs and data model together so the application can be tested and maintained as it grows.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    deliverables: [
      "Interactive workflow prototype and screen architecture",
      "Authenticated React / Next.js application with role controls",
      "Versioned APIs and relational database schema",
      "Automated tests, accessibility checks and deployment pipeline",
    ],
    comparison: {
      title: "Custom web application vs. template or CMS",
      intro: "Choosing the right architecture for customer portals and operational web software.",
      columns: ["Dimension", "Custom Web App", "Template / No-Code CMS"],
      rows: [
        [
          "Permissions & workflows",
          "Fine-grained roles, multi-step approvals and audit logs",
          "Limited to plugin rules and public/private page gates",
        ],
        [
          "Backend integration",
          "Clean APIs synced with ERP, payments and internal databases",
          "Fragile webhook chains and third-party sync limits",
        ],
        [
          "Speed & accessibility",
          "Server-rendered routes, keyboard navigation and lean bundles",
          "Heavy plugin scripts and layout constraints",
        ],
        [
          "Maintainability",
          "Typed codebase with tests owned by your organisation",
          "Dependent on third-party plugin updates and platform changes",
        ],
      ],
    },
    faqs: [
      {
        question: "What stack does Calcify use for web development?",
        answer:
          "We primarily build modern web applications with React, Next.js, TypeScript, Node.js and PostgreSQL, choosing server rendering, API design and caching strategies around your traffic and permission model.",
      },
      {
        question: "Can a new web portal connect to our existing backend or ERP?",
        answer:
          "Yes. We design customer and partner portals to authenticate users safely and read or write against your existing APIs, ERP or databases without duplicating operational records.",
      },
      {
        question: "How often do we see progress during a web build?",
        answer:
          "We work in 14-day sprints and demo working software at the end of every sprint, with typed, tested and code-reviewed changes throughout.",
      },
    ],
    related: ["mobile", "qa"],
  },
  {
    slug: "ai",
    path: "/services/ai-development",
    title: "AI Development",
    body: "Machine learning, computer vision, natural language processing and generative AI that do real work inside your business — automating operations and surfacing new insight.",
    description:
      "AI development in Colombo, Sri Lanka & worldwide for document workflows, internal search, computer vision and measurable automation. Discuss your project.",
    summary:
      "Calcify International builds practical AI systems in Colombo, Sri Lanka for global teams — covering document extraction, grounded internal search, computer vision and workflow automation evaluated against real examples.",
    approach:
      "Start with one task and agree on what a good result looks like. We use representative examples to compare the model with the current workflow, document where it fails and decide when someone needs to review an output. The same evaluation criteria can be used to monitor the system after deployment.",
    capabilities: [
      {
        title: "Document and language workflows",
        body: "Classify incoming documents, extract key fields or build internal search that points users back to source material.",
      },
      {
        title: "Computer vision and machine learning",
        body: "Evaluate image recognition, classification or prediction against examples that reflect real operating conditions.",
      },
      {
        title: "Evaluation and integration",
        body: "Connect models to existing tools, define review steps and measure quality, latency and operating costs.",
      },
    ],
    stack: ["Python", "PyTorch", "TensorFlow", "OpenAI / LLM APIs", "PostgreSQL"],
    deliverables: [
      "Evaluation dataset and accuracy/latency baseline",
      "Model or retrieval pipeline wired to source citations",
      "Human-in-the-loop review interface for edge cases",
      "Production monitoring for quality, cost and drift",
    ],
    comparison: {
      title: "Choosing the right AI approach",
      intro: "Not every automation problem needs a custom model; we match the method to the task.",
      columns: ["Approach", "Best suited for", "Key guardrail"],
      rows: [
        [
          "Document & retrieval AI",
          "Extracting fields from files or answering questions from company docs",
          "Source citations back to original records and confidence thresholds",
        ],
        [
          "Custom ML & computer vision",
          "Image triage, forecasting or structured classification at volume",
          "Validation on representative real-world edge cases before rollout",
        ],
        [
          "Deterministic rules & APIs",
          "Exact calculations, accounting controls and predictable routing",
          "Zero model ambiguity; faster, cheaper and fully auditable",
        ],
      ],
    },
    faqs: [
      {
        question: "How does Calcify measure whether an AI feature actually works?",
        answer:
          "Before building for production, we assemble representative test cases from your current workflow, agree on accuracy and latency criteria, document failure modes and keep human review where errors carry business risk.",
      },
      {
        question: "Can generative AI workflows cite our internal documents instead of guessing?",
        answer:
          "Yes. For internal knowledge search and document triage, we design retrieval pipelines that ground responses in your approved source material and surface links back to the original document.",
      },
      {
        question: "Can you integrate AI into our existing ERP, web or mobile tools?",
        answer:
          "Yes. Models are only useful when wired into daily operations, so we build the APIs, review queues and cost monitoring needed to connect AI into your current software.",
      },
    ],
    related: ["data", "cloud"],
  },
  {
    slug: "mobile",
    seoName: "Mobile Apps",
    path: "/services/mobile-app-development",
    title: "Mobile App Development",
    body: "Native and cross-platform apps for iOS and Android. From consumer apps to enterprise mobility, designed to be fast, intuitive and used every day.",
    description:
      "Custom iOS and Android mobile app development in Colombo, Sri Lanka & worldwide. Native and cross-platform apps engineered by Calcify. Book a call.",
    summary:
      "Calcify International designs and develops native and cross-platform iOS and Android applications in Colombo, Sri Lanka for consumer and field-operations teams worldwide.",
    approach:
      "We identify the jobs people will do on a phone and the conditions they will do them in. Camera access, unreliable connectivity and notification permissions can change the architecture. Those requirements help us choose between native and cross-platform development and define what to test on real devices.",
    capabilities: [
      {
        title: "Customer-facing apps",
        body: "Design mobile experiences around account access, onboarding and the actions customers return to perform.",
      },
      {
        title: "Field and operations apps",
        body: "Plan data capture and synchronisation around the devices and connectivity available to staff.",
      },
      {
        title: "Backend and release preparation",
        body: "Connect app data to existing APIs and prepare device testing, release builds and store submissions.",
      },
    ],
    stack: ["Flutter", "Swift", "Kotlin", "Node.js", "REST / GraphQL APIs"],
    deliverables: [
      "iOS and Android UI flows tuned for mobile ergonomics",
      "Offline-aware sync and push notification architecture",
      "Real-device test runs across target screen sizes",
      "App Store and Google Play release build preparation",
    ],
    comparison: {
      title: "Native (Swift / Kotlin) vs. cross-platform (Flutter)",
      intro: "We recommend native or cross-platform based on hardware needs, offline complexity and team budget.",
      columns: ["Dimension", "Cross-Platform (Flutter)", "Native (Swift & Kotlin)"],
      rows: [
        [
          "Codebase",
          "One shared application codebase for both iOS and Android",
          "Separate platform codebases tailored to iOS and Android",
        ],
        [
          "Hardware & OS APIs",
          "Covers camera, GPS, biometrics and notifications cleanly",
          "Direct day-one access to specialised sensors and OS features",
        ],
        [
          "Release cadence",
          "Faster feature parity across both app stores from one team",
          "Independent platform releases when OS cycles diverge",
        ],
        [
          "Best fit",
          "Customer apps, omnichannel commerce and field tools",
          "Hardware-heavy, latency-critical or OS-deep products",
        ],
      ],
    },
    faqs: [
      {
        question: "Should we build our mobile app with Flutter or native Swift and Kotlin?",
        answer:
          "Most customer portals, commerce apps and field tools move faster with a shared Flutter codebase across iOS and Android. We choose native Swift and Kotlin when deep OS integrations, specialised hardware or platform-specific UI demands justify separate codebases.",
      },
      {
        question: "Can the mobile app work when field staff lose internet connection?",
        answer:
          "Yes. If your team operates in warehouses or low-connectivity areas, we design local caching, queued submissions and conflict-safe synchronisation up front.",
      },
      {
        question: "Do you help with App Store and Google Play submission?",
        answer:
          "Yes. We connect the app to your backend APIs, test on real devices and prepare signed release builds and store submission checklists.",
      },
    ],
    related: ["web", "qa"],
  },
  {
    slug: "cloud",
    path: "/services/cloud-solutions",
    title: "Cloud Solutions",
    body: "Scalable cloud architecture on AWS, Azure and GCP. Cloud migration, DevOps automation and multi-cloud strategies built for resilience.",
    description:
      "Cloud architecture and migration on AWS, Azure and GCP from Colombo, Sri Lanka for global businesses. Build resilient systems with Calcify International.",
    summary:
      "Calcify International architects, migrates and automates cloud infrastructure across AWS, Azure and Google Cloud from Colombo, Sri Lanka — prioritising predictable rollouts, cost visibility and recovery readiness.",
    approach:
      "We assess what is running today, which services depend on one another and how much downtime each workload can tolerate. Then we can group migration steps, plan a rollback and establish monitoring before switching traffic. The platform choice follows the workload, team skills and cost constraints.",
    capabilities: [
      {
        title: "Cloud architecture and migration",
        body: "Plan environments, network boundaries and data migration around the workload's availability requirements.",
      },
      {
        title: "DevOps and delivery automation",
        body: "Define repeatable builds and deployments, with infrastructure configuration your team can review and reproduce.",
      },
      {
        title: "Reliability and cost visibility",
        body: "Set up monitoring, review resource use and plan backup and recovery checks for the services that matter most.",
      },
    ],
    stack: ["AWS", "Microsoft Azure", "Google Cloud (GCP)", "Kubernetes", "CI/CD Pipelines"],
    deliverables: [
      "Dependency map and phased cloud migration runbook",
      "Reproducible infrastructure and environment setup",
      "Automated CI/CD build, test and rollback pipelines",
      "Health monitoring, alerting and backup verification checks",
    ],
    comparison: {
      title: "Single-cloud vs. multi-cloud architecture",
      intro: "Platform selection follows workload requirements, team skills and operational overhead.",
      columns: ["Dimension", "Focused Single-Cloud (AWS / Azure / GCP)", "Multi-Cloud Strategy"],
      rows: [
        [
          "Operational simplicity",
          "One IAM, billing and networking model to secure and monitor",
          "Higher tooling and governance surface across providers",
        ],
        [
          "Cost visibility",
          "Consolidated spend tracking and reserved capacity planning",
          "Requires cross-cloud cost aggregation and egress care",
        ],
        [
          "When it fits",
          "Most product, ERP and web workloads needing speed and clarity",
          "Regulatory residency, specific AI services or enterprise M&A",
        ],
      ],
    },
    faqs: [
      {
        question: "Which cloud providers does Calcify International support?",
        answer:
          "We work across all three major clouds—Amazon Web Services (AWS), Microsoft Azure and Google Cloud Platform (GCP)—choosing the platform that fits your existing licences, team skills and workload needs.",
      },
      {
        question: "How do you reduce downtime risk during a cloud migration?",
        answer:
          "We map service dependencies first, move workloads in grouped stages, test database replication and verify a documented rollback plan before switching live traffic.",
      },
      {
        question: "Will our team be able to manage the infrastructure after launch?",
        answer:
          "Yes. We define infrastructure and deployment pipelines in versioned configuration files with clear runbooks so your team can review, reproduce and audit every environment.",
      },
    ],
    related: ["security", "transformation"],
  },
  {
    slug: "security",
    path: "/services/cybersecurity",
    title: "Cybersecurity",
    body: "Security assessments, zero-trust architecture, monitoring and compliance groundwork that protect critical systems and data.",
    description:
      "Cybersecurity assessments, zero-trust identity architecture and cloud monitoring from Colombo, Sri Lanka for global teams. Protect systems with Calcify.",
    summary:
      "Calcify International helps organisations in Sri Lanka and worldwide assess application and cloud exposure, design least-privilege access controls and establish practical security monitoring.",
    approach:
      "We map the systems that hold sensitive data and how people and services reach them. The assessment helps prioritise changes by the impact of an incident and the effort to make the fix. Scope, authorisation and the systems to be tested are agreed before technical work begins.",
    capabilities: [
      {
        title: "Security assessment",
        body: "Review application and infrastructure exposure and turn findings into a prioritised remediation plan.",
      },
      {
        title: "Identity and access design",
        body: "Define roles, service identities and network boundaries with least-privilege and zero-trust principles.",
      },
      {
        title: "Monitoring and readiness",
        body: "Identify the events to log and who should respond, with controls your team can document and verify.",
      },
    ],
    stack: ["Zero-Trust IAM", "Cloud Security Posture", "OWASP Testing", "Audit Logging"],
    deliverables: [
      "Scoped asset and data-sensitivity map",
      "Prioritised remediation plan ranked by impact and effort",
      "Least-privilege role and service-boundary design",
      "Security event logging and incident-response checklist",
    ],
    comparison: {
      title: "Point-in-time assessment vs. built-in zero-trust controls",
      intro: "Combining immediate risk discovery with lasting architectural controls.",
      columns: ["Dimension", "Security Assessment", "Zero-Trust & Monitoring Architecture"],
      rows: [
        [
          "Primary goal",
          "Uncover and rank existing application and cloud exposure",
          "Prevent lateral movement and detect anomalies continuously",
        ],
        [
          "Output",
          "Prioritised remediation backlog with clear fixes",
          "Role boundaries, service identities and auditable event logs",
        ],
        [
          "Best timing",
          "Before major launches, audits or legacy handovers",
          "Built alongside new ERP, web, AI and cloud development",
        ],
      ],
    },
    faqs: [
      {
        question: "What happens before a security assessment starts?",
        answer:
          "We agree in writing on the exact scope, authorised systems and testing rules, then map where sensitive data lives and how users and services authenticate.",
      },
      {
        question: "Do you only audit security, or also implement the fixes?",
        answer:
          "Both. Because our engineering team also builds web, cloud and ERP platforms, we turn assessment findings into concrete code, identity and network fixes.",
      },
      {
        question: "Can you help prepare technical groundwork for data protection obligations?",
        answer:
          "Yes. We help put access controls, encryption, audit logging and documented operational checks in place to support internal governance and regional privacy expectations such as Sri Lanka's PDPA or GDPR.",
      },
    ],
    related: ["cloud", "qa"],
  },
  {
    slug: "transformation",
    path: "/services/digital-transformation",
    title: "Digital Transformation",
    body: "Strategy and hands-on delivery of transformation roadmaps. We modernise legacy systems, automate workflows and make change stick.",
    description:
      "Practical digital transformation and legacy modernisation in Colombo, Sri Lanka & worldwide. Replace manual workflows with Calcify International.",
    summary:
      "Calcify International partners with businesses in Colombo, Sri Lanka and worldwide to map disconnected workflows, retire fragile spreadsheets and deliver phased software modernisation that teams actually adopt.",
    approach:
      "We follow a workflow with the people doing the work and identify where it stalls, needs rework or depends on one person. That lets us separate changes a team can make quickly from the parts that need new software. Each phase can have its own acceptance criteria, migration plan and owner.",
    capabilities: [
      {
        title: "Workflow and systems review",
        body: "Map current processes and identify where spreadsheets, legacy tools and manual handoffs are doing the same job.",
      },
      {
        title: "Modernisation roadmap",
        body: "Prioritise work by business impact, dependencies and risk so each phase has a clear purpose.",
      },
      {
        title: "Automation and phased rollout",
        body: "Pilot the redesigned workflow with its users, plan the switch and provide documentation for the people running it.",
      },
    ],
    stack: ["Process Mapping", "API Bridges", "Custom ERP / Web", "Phased Migration"],
    deliverables: [
      "As-is workflow audit highlighting bottlenecks and duplicate entry",
      "Phased modernisation roadmap with owners and acceptance criteria",
      "Pilot software rollout tested with frontline operators",
      "Cutover plan and operational documentation",
    ],
    comparison: {
      title: "Phased modernisation vs. big-bang rewrite",
      intro: "Reducing operational disruption when replacing legacy systems and manual processes.",
      columns: ["Dimension", "Phased Modernisation (Calcify)", "Big-Bang Rewrite"],
      rows: [
        [
          "Operational risk",
          "One workflow piloted and validated at a time",
          "High cutover risk if multiple departments switch at once",
        ],
        [
          "Time to impact",
          "High-friction bottlenecks improved in early 14-day sprints",
          "Months of engineering before staff use anything new",
        ],
        [
          "Team adoption",
          "Frontline users test each phase and shape ergonomics",
          "Steep training curve on launch day across the whole company",
        ],
      ],
    },
    faqs: [
      {
        question: "Do we need to replace all of our legacy tools at once?",
        answer:
          "No. We separate quick operational improvements from areas that genuinely need new software, and roll out changes in phases with clear acceptance criteria so daily operations stay stable.",
      },
      {
        question: "How do you make sure staff actually adopt the new workflow?",
        answer:
          "We shadow the people doing the work from Week 1, pilot redesigned flows with real users early and provide hands-on training and documentation on release day.",
      },
      {
        question: "How does digital transformation connect to ERP or data analytics?",
        answer:
          "Transformation often starts by mapping the process, then leads directly into custom ERP modules, API integrations or clean reporting pipelines where bottlenecks are highest.",
      },
    ],
    related: ["erp", "cloud"],
  },
  {
    slug: "data",
    path: "/services/data-analytics",
    title: "Data Analytics",
    body: "Real-time dashboards, data warehousing, ETL pipelines and business intelligence that turn raw data into decisions.",
    description:
      "Data analytics, ETL pipelines, data warehousing and BI dashboards built in Colombo, Sri Lanka for global teams. Turn operational data into decisions.",
    summary:
      "Calcify International builds reliable ETL pipelines, data warehouses and role-based BI dashboards in Colombo, Sri Lanka for teams worldwide, ensuring metric definitions and data quality hold up under scrutiny.",
    approach:
      "We start with a decision the team needs to make and the data required to make it. We agree on definitions for metrics and check how often the source data changes. That helps determine what needs live reporting and where scheduled refreshes are enough.",
    capabilities: [
      {
        title: "Data pipelines and warehousing",
        body: "Connect systems, validate incoming records and organise the data so teams can reuse it across reports.",
      },
      {
        title: "Dashboards and business intelligence",
        body: "Design role-based reports with clear definitions and enough context to interpret changes.",
      },
      {
        title: "Data quality and monitoring",
        body: "Check for missing or delayed records and give the people responsible for each source a way to trace errors.",
      },
    ],
    stack: ["PostgreSQL", "Python ETL", "Data Warehousing", "Role-Based BI Dashboards"],
    deliverables: [
      "Shared metric glossary and source-to-report lineage",
      "Validated ETL pipelines with missing/delayed-record alerts",
      "Reusable analytical warehouse schema",
      "Role-specific executive and operational dashboards",
    ],
    comparison: {
      title: "Scheduled warehouse refreshes vs. live operational dashboards",
      intro: "Matching reporting latency to the decisions your teams actually make.",
      columns: ["Dimension", "Scheduled Warehouse Refreshes", "Live / Near-Real-Time Streams"],
      rows: [
        [
          "Best suited for",
          "Finance, weekly executive KPIs, cohort & margin analysis",
          "Dispatch, warehouse stock, SLA monitoring and live ops",
        ],
        [
          "Source system load",
          "Runs off-peak or via replicas with minimal production impact",
          "Requires event queues or read-isolated streaming architecture",
        ],
        [
          "Complexity & cost",
          "Lower infrastructure overhead and simpler reconciliation",
          "Higher engineering and monitoring investment",
        ],
      ],
    },
    faqs: [
      {
        question: "Why do two reports from different departments often show different numbers?",
        answer:
          "Usually because systems define metrics slightly differently or sync on different schedules. We start by agreeing on one shared metric glossary and tracing each figure back to its source table.",
      },
      {
        question: "Do all dashboards need real-time streaming data?",
        answer:
          "Not always. Operational queues and inventory often benefit from live updates, while financial and management reporting are frequently cleaner and cheaper on validated scheduled refreshes.",
      },
      {
        question: "Can you combine data from our ERP, CRM and spreadsheets into one warehouse?",
        answer:
          "Yes. We build validated ETL pipelines that bring scattered sources into a single warehouse and alert data owners if an upstream feed is delayed or malformed.",
      },
    ],
    related: ["erp", "ai"],
  },
  {
    slug: "qa",
    seoName: "Software QA",
    path: "/services/software-qa-testing",
    title: "Software QA and Testing Services",
    body: "Automated, performance and security testing with CI/CD quality gates, so every release ships with confidence.",
    description:
      "Software QA and automated testing in Colombo, Sri Lanka & worldwide. Build CI/CD regression suites, performance checks and release gates with Calcify.",
    summary:
      "Calcify International builds automated regression suites, performance checks and CI/CD quality gates in Colombo, Sri Lanka for engineering teams worldwide so critical user journeys are verified before every release.",
    approach:
      "We agree which journeys would cost the business most if they broke and test those first. Stable checks belong in the delivery pipeline, while new or changing features often need exploratory testing. The goal is a test suite the team can run and use to decide whether a release is ready.",
    capabilities: [
      {
        title: "Functional and regression testing",
        body: "Verify core workflows and failure states across the browsers, devices and roles your users depend on.",
      },
      {
        title: "Automation and CI/CD",
        body: "Automate repeatable checks and report failures with enough detail to reproduce and fix them.",
      },
      {
        title: "Performance and security checks",
        body: "Exercise agreed workloads and risk scenarios, then document results against agreed release criteria.",
      },
    ],
    stack: ["CI/CD Quality Gates", "Automated E2E & API Suites", "Load Testing", "Cross-Device QA"],
    deliverables: [
      "Risk-prioritised test plan covering critical revenue/ops flows",
      "Repeatable automated regression suite wired into CI/CD",
      "Exploratory test charters for fast-changing product features",
      "Load, failure-mode and release readiness reports",
    ],
    comparison: {
      title: "CI/CD regression automation vs. exploratory testing",
      intro: "Strong QA teams pair fast automated checks with human exploratory testing.",
      columns: ["Dimension", "CI/CD Regression Automation", "Exploratory & Device Testing"],
      rows: [
        [
          "What it covers",
          "Stable, high-value journeys (checkout, auth, approvals, APIs)",
          "New features, complex UX states and real-device edge cases",
        ],
        [
          "When it runs",
          "Automatically on every pull request and pre-release gate",
          "During sprint builds and before major releases",
        ],
        [
          "Maintenance",
          "Kept lean and deterministic so teams trust failures",
          "Adapts immediately as interfaces and requirements evolve",
        ],
      ],
    },
    faqs: [
      {
        question: "What should we automate first if we have zero tests today?",
        answer:
          "Start with the workflows that would hurt the business most if they broke—such as sign-in, payments, approvals or core API contracts—rather than chasing 100% coverage on low-risk screens.",
      },
      {
        question: "Can Calcify wire QA checks directly into our existing CI/CD pipeline?",
        answer:
          "Yes. We build deterministic test suites that run on pull requests and release branches, reporting clear failure traces so developers can reproduce issues immediately.",
      },
      {
        question: "Do you test mobile apps and APIs as well as web applications?",
        answer:
          "Yes. We test web applications, backend APIs, ERP workflows and iOS and Android apps across real device and browser matrices.",
      },
    ],
    related: ["web", "mobile"],
  },
];

export const pageFaqs: Record<"home" | "about" | "services" | "contact", FaqItem[]> = {
  home: [
    {
      question: "What does Calcify International do?",
      answer:
        "Calcify International is a software engineering studio in Colombo, Sri Lanka building custom ERP systems, web applications, AI workflows, mobile apps, cloud architecture, cybersecurity controls, data pipelines, digital transformation roadmaps and automated QA for businesses locally and worldwide.",
    },
    {
      question: "Where is Calcify International located and which regions do you serve?",
      answer:
        "Our studio is based in Colombo, Sri Lanka (UTC+5:30) and works with organisations across Sri Lanka as well as international teams in Australia, the United Kingdom, the United States and the wider Asia-Pacific region.",
    },
    {
      question: "How does Calcify International build custom software?",
      answer:
        "Every engagement follows five stages: Week 1 discovery workshops, Weeks 2–3 data and screen architecture, 14-day build sprints with live demos and code review, zero-downtime launch with staff training, and ongoing monitoring and roadmap improvements.",
    },
    {
      question: "Who works on a Calcify International project?",
      answer:
        "The senior engineers and designers in your first discovery workshop are the same people writing the production code and supporting the system after launch—with zero account-manager handoffs. We take on a small number of founding clients at a time.",
    },
    {
      question: "How are software projects scoped and priced?",
      answer:
        "After a short discovery call, we deliver a written scope, timeline, team plan and quote with no obligation. Typical enquiry budget ranges span under $10k, $10k–$50k and $50k+, depending on system complexity and phase count.",
    },
  ],
  about: [
    {
      question: "What makes Calcify International different from larger outsourcing agencies?",
      answer:
        "There are zero handoffs between sales and engineering. The senior engineers who join your first workshop design the architecture, write and review the code, and support your team after launch.",
    },
    {
      question: "What does taking on founding clients mean?",
      answer:
        "Calcify is a focused studio with no published client case studies yet. We keep our active roster small so founding clients get direct senior engineering attention across strategy, design, build and post-launch support.",
    },
    {
      question: "How do you keep custom software maintainable as a business grows?",
      answer:
        "Every project is built with typed interfaces, documented data models, automated tests, code review on every change and reproducible cloud configuration so your systems remain easy to extend.",
    },
  ],
  services: [
    {
      question: "Can we engage Calcify for one discipline, or only full-stack builds?",
      answer:
        "Either. Some clients engage us to build a complete custom ERP or web platform; others bring us in for a focused discipline such as cloud migration, AI workflow evaluation, security assessment or CI/CD QA automation.",
    },
    {
      question: "How fast do engagements move from discovery to working software?",
      answer:
        "Discovery workshops happen in Week 1, architecture and screen blueprints are agreed in Weeks 2–3, and working software is demoed every 14 days once sprint delivery starts.",
    },
    {
      question: "Which cloud and mobile platforms do you build on?",
      answer:
        "We architect cloud infrastructure across AWS, Microsoft Azure and Google Cloud Platform (GCP), and build mobile applications for both iOS and Android using native Swift/Kotlin or cross-platform Flutter.",
    },
    {
      question: "Are testing and security part of every build?",
      answer:
        "Yes. Role-based permissions, input validation, automated regression checks and deployment quality gates are built into our engineering workflow rather than added only at the end.",
    },
  ],
  contact: [
    {
      question: "What happens after I submit a project enquiry?",
      answer:
        "You receive an email confirmation, we review your note, and we arrange a short discovery call to clarify workflows, constraints and risks—followed by a written plan, timeline and quote with no obligation.",
    },
    {
      question: "What should I include in my project brief?",
      answer:
        "A few lines describing what you want to change, which users or departments are involved, any existing systems to integrate and your rough timeframe or budget range is enough to start a useful conversation.",
    },
    {
      question: "How can we reach Calcify directly across timezones?",
      answer:
        "You can use the contact form, email hello@calcifyint.com, call +94 71 717 0333 or message us on WhatsApp. Operating from Colombo (UTC+5:30), we schedule overlap windows for APAC, UK/EU and US teams.",
    },
  ],
};

export type Concept = {
  slug: string;
  /**
   * "concept": a platform we are set up to build, written as a study of how we
   * would approach it. Never present a concept as client work.
   * "case-study": a real, shipped client project; fill in `client` and `results`
   * only with facts the client has agreed to publish.
   */
  kind: "concept" | "case-study";
  title: string;
  category: string;
  body: string;
  stack: string[];
  servicePath: `/services/${string}`;
  /** Which code-drawn scene illustrates it (see ConceptVisual). */
  visual: "bank" | "scan" | "city" | "commerce";
  /** Meta description for the study page (≤160 chars). */
  description: string;
  /** Case studies only: client name or an anonymised description. */
  client?: string;
  /** Case studies only: measured outcomes the client agreed to publish. */
  results?: Fact[];
  challenge: string[];
  approach: { heading: string; body: string }[];
  architecture: string[];
  /** Concepts: what the platform is designed to achieve (targets, not claims). */
  outcomes: string[];
};

/** Platforms we are set up to build — concepts, not client case studies. */
export const work: Concept[] = [
  {
    slug: "digital-banking-platform",
    kind: "concept",
    title: "Digital banking platform",
    category: "ERP / FinTech",
    body: "Accounts, payments, lending and reporting on one modern core — designed to migrate from legacy systems without downtime.",
    stack: ["Next.js", "Kotlin", "PostgreSQL"],
    servicePath: "/services/erp-development",
    visual: "bank",
    description:
      "Concept study: how Calcify would build a digital banking core for accounts, payments and lending, migrated from legacy systems without downtime.",
    challenge: [
      "Many banks, microfinance institutions and credit cooperatives run on cores that are decades old. Products take months to launch, reports are stitched together from overnight batch files, and every new channel means another fragile integration.",
      "Replacing the core is high-stakes: balances must reconcile to the cent, regulators expect a full audit trail, and customers cannot lose access to their money for a single day.",
    ],
    approach: [
      {
        heading: "Strangler migration, not a big-bang switch",
        body: "New services sit beside the legacy core and take over one product at a time (savings first, then payments, then lending). Both systems run in parallel with automated reconciliation until each product is proven.",
      },
      {
        heading: "Ledger first",
        body: "A double-entry ledger with immutable postings is the source of truth. Every balance can be rebuilt from its history, which makes audits and reconciliation straightforward.",
      },
      {
        heading: "Channels on one API",
        body: "Web banking, mobile apps, branch tools and partner integrations all use the same documented API, so a feature ships to every channel at once.",
      },
    ],
    architecture: [
      "Kotlin services for accounts, payments and lending, each owning its data in PostgreSQL",
      "Event stream between services, so reporting and fraud checks never slow down transactions",
      "Next.js customer and staff portals with role-based access and maker-checker approvals",
      "Automated reconciliation against the legacy core during migration",
      "Audit log of every change, with data encrypted at rest and in transit",
    ],
    outcomes: [
      "New products configured in weeks rather than months",
      "Real-time balances and reporting instead of overnight batches",
      "A phased migration with no customer-facing downtime",
      "A complete, queryable audit trail for regulators",
    ],
  },
  {
    slug: "ai-diagnostics-assistant",
    kind: "concept",
    title: "AI diagnostics assistant",
    category: "AI / HealthTech",
    body: "Computer-vision models that pre-read medical images and route urgent cases first, with clinicians always in the loop.",
    stack: ["Python", "PyTorch", "FHIR"],
    servicePath: "/services/ai-development",
    visual: "scan",
    description:
      "Concept study: an AI assistant that pre-reads medical images and prioritises urgent cases for clinicians, built on FHIR with humans always in the loop.",
    challenge: [
      "Radiology and pathology teams face growing image volumes with the same number of specialists. Urgent findings can wait in a queue behind routine scans simply because of arrival order.",
      "Any AI in this setting must support clinicians rather than replace them, explain its suggestions, and fit into the systems hospitals already use.",
    ],
    approach: [
      {
        heading: "Triage, not diagnosis",
        body: "The model scores each study for likely urgency and highlights regions of interest. Clinicians still read every case; the assistant changes the order and draws attention, it never signs off.",
      },
      {
        heading: "Built on healthcare standards",
        body: "Studies and results flow through FHIR and DICOM interfaces, so the assistant plugs into existing PACS and hospital information systems instead of becoming another silo.",
      },
      {
        heading: "Measured before it is trusted",
        body: "Models are validated on local, held-out data with clinicians, monitored for drift after launch, and every suggestion is logged alongside the final clinical decision.",
      },
    ],
    architecture: [
      "PyTorch computer-vision models served behind an internal inference API",
      "FHIR and DICOM integration with existing PACS and hospital systems",
      "Priority worklist with region-of-interest overlays for clinicians",
      "Model monitoring, versioning and a full audit log of suggestions and decisions",
      "De-identified data pipelines and role-based access for patient privacy",
    ],
    outcomes: [
      "Urgent studies reach a clinician sooner",
      "Clinicians stay in control of every decision",
      "Fits existing hospital systems rather than replacing them",
      "Transparent, auditable model behaviour over time",
    ],
  },
  {
    slug: "smart-city-operations",
    kind: "concept",
    title: "Smart city operations",
    category: "IoT / Cloud",
    body: "Live sensor data for traffic, energy and waste on one control-room dashboard, running on resilient multi-cloud infrastructure.",
    stack: ["MQTT", "Kubernetes", "AWS"],
    servicePath: "/services/cloud-solutions",
    visual: "city",
    description:
      "Concept study: a control-room platform that brings live traffic, energy and waste sensor data together on resilient cloud infrastructure.",
    challenge: [
      "City departments often run separate systems for traffic signals, street lighting, energy and waste collection. Operators switch between screens, and data that could prevent problems arrives too late to act on.",
      "Sensors are spread across a city on unreliable networks, and the platform has to keep working when connections drop or a cloud region has an outage.",
    ],
    approach: [
      {
        heading: "One live picture",
        body: "Sensor feeds from every department arrive through a single MQTT gateway and appear on one map-based control-room dashboard, with alerts routed to the right team.",
      },
      {
        heading: "Built for unreliable networks",
        body: "Edge devices buffer readings when offline and sync when they reconnect, so no data is lost and the dashboard shows how fresh each reading is.",
      },
      {
        heading: "Resilient by design",
        body: "Services run on Kubernetes across availability zones, with infrastructure as code so the whole platform can be rebuilt in another region if needed.",
      },
    ],
    architecture: [
      "MQTT ingestion gateway with device identity and certificates",
      "Kubernetes services on AWS across multiple availability zones",
      "Time-series storage for sensor history and trend analysis",
      "Map-based control-room dashboard with role-based alerting",
      "Infrastructure as code, monitoring and automated failover",
    ],
    outcomes: [
      "Departments working from one shared, live view of the city",
      "Faster response to faults, congestion and overflowing bins",
      "No data lost when sensors go offline",
      "A platform that keeps running through infrastructure failures",
    ],
  },
  {
    slug: "omnichannel-commerce",
    kind: "concept",
    title: "Omnichannel commerce",
    category: "Web / Mobile",
    body: "One system for web, mobile and in-store — catalogue, payments, inventory and fulfilment kept in sync in real time.",
    stack: ["Flutter", "Node.js", "Stripe"],
    servicePath: "/services/web-development",
    visual: "commerce",
    description:
      "Concept study: one commerce platform for web, mobile and in-store sales, with catalogue, payments, inventory and fulfilment in sync in real time.",
    challenge: [
      "Retailers selling online, in an app and in stores often run a different system for each. Stock counts drift, a product sells out online while it sits on a shelf, and customers get different prices and promotions depending on where they shop.",
      "Every extra channel multiplies the manual work of keeping catalogues, orders and inventory aligned.",
    ],
    approach: [
      {
        heading: "One catalogue and one stock count",
        body: "Products, prices and inventory live in a single service that every channel reads from, so a sale anywhere updates availability everywhere within seconds.",
      },
      {
        heading: "Shared apps, native feel",
        body: "A Flutter app serves iOS and Android customers and in-store staff from one codebase, alongside a fast web storefront on the same API.",
      },
      {
        heading: "Fulfilment that picks the best source",
        body: "Orders are routed to the nearest store or warehouse with stock, with click-and-collect and returns handled across channels.",
      },
    ],
    architecture: [
      "Node.js services for catalogue, pricing, inventory and orders",
      "Flutter apps for customers and in-store staff; web storefront on the same API",
      "Stripe payments, with local gateways where needed",
      "Real-time inventory events across stores, warehouses and online",
      "Integration with accounting, couriers and existing POS systems",
    ],
    outcomes: [
      "Accurate stock across every channel",
      "Consistent prices and promotions online and in store",
      "Faster fulfilment from the nearest location",
      "One platform to maintain instead of several",
    ],
  },
];

export function getWorkBySlug(slug: string): Concept | undefined {
  return work.find((w) => w.slug === slug);
}

export const footer = {
  tagline:
    "Engineering tomorrow's digital infrastructure in Colombo, Sri Lanka — ERP, AI, cloud and mobile built by one senior team for businesses worldwide.",
  columns: [
    {
      heading: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "How we work", href: "/about#how" },
        { label: "All Services", href: "/services" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Services",
      links: services.map((s) => ({
        label: s.seoName ?? s.title.replace(" Development", ""),
        href: s.path,
      })),
    },
    {
      heading: "Explore",
      links: [
        { label: "Engineering Guides", href: "/guides" },
        { label: "Australia Delivery", href: "/regions/australia" },
        { label: "What we build", href: "/work" },
        { label: "How we build", href: "/#build" },
        { label: "Process", href: "/#process" },
        { label: "LLM Summary", href: "/llms.txt" },
        { label: "Privacy Policy", href: "/privacy" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Calcify International. All rights reserved.`,
};
