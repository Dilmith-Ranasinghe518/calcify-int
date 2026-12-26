import type { ServiceComparison } from "./content";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  /** Short title so `${seoTitle} | Calcify International` stays <= 60 chars. */
  seoTitle: string;
  description: string;
  /** Direct 1-2 sentence summary for readers and AI search engines (GEO). */
  tldr: string;
  category: string;
  publishedAt: string;
  keywords: string[];
  servicePath: `/services/${string}`;
  serviceTitle: string;
  comparison?: ServiceComparison;
  sections: GuideSection[];
  takeaway: string;
}

export const GUIDES: Guide[] = [
  {
    slug: "custom-erp-vs-off-the-shelf-erp",
    title: "Custom ERP vs. Off-the-Shelf ERP: Choosing the Right Architecture",
    seoTitle: "Custom ERP vs. Off-the-Shelf ERP",
    description:
      "How businesses in Sri Lanka and worldwide decide between off-the-shelf ERP suites and custom ERP development built around real approvals and workflows.",
    tldr: "Off-the-shelf ERP fits standard single-entity workflows quickly, while custom ERP wins when multi-department approvals, legacy integrations, or per-seat licensing make rigid templates expensive to maintain.",
    category: "ERP Architecture",
    publishedAt: "2026-12-25",
    keywords: [
      "custom ERP vs off-the-shelf ERP",
      "custom ERP development Sri Lanka",
      "enterprise resource planning Colombo",
      "bespoke approval workflow software",
    ],
    servicePath: "/services/erp-development",
    serviceTitle: "ERP System Development",
    comparison: {
      title: "Custom ERP vs. off-the-shelf ERP",
      intro: "How bespoke ERP engineering compares with pre-packaged suites across process fit, cost and control.",
      columns: ["Criteria", "Custom ERP (Calcify)", "Off-the-shelf ERP"],
      rows: [
        [
          "Process fit",
          "Built around your exact approvals, branches and accounting controls",
          "Requires adapting team operations to pre-built templates",
        ],
        [
          "Licensing cost",
          "One-time development investment with no per-user seat fees",
          "Recurring per-seat licensing that scales with headcount",
        ],
        [
          "Integrations",
          "Native connectors to existing accounting, banking and warehouse tools",
          "Limited to supported marketplace plugins or costly middleware",
        ],
        [
          "Time to value",
          "Phased rollout starting with the highest-friction workflow in weeks",
          "Rapid initial setup, often followed by lengthy configuration",
        ],
      ],
    },
    sections: [
      {
        heading: "Where off-the-shelf ERP hits friction",
        paragraphs: [
          "Packaged ERP suites work well when a business runs standard chart-of-accounts and warehouse rules without custom handoffs. Friction shows up when multi-branch approvals, local tax or banking formats, or department-specific validations force staff back into spreadsheets alongside the ERP.",
          "As headcount grows, per-seat subscription tiers also compound quickly—especially when occasional approvers or warehouse clerks need access just to view or sign off on requests.",
        ],
      },
      {
        heading: "How Calcify scopes a first ERP module cleanly",
        paragraphs: [
          "Rather than attempting an all-at-once replacement, we start by tracing one real transaction end to end—such as a purchase request through approval, receipt and financial reconciliation:",
        ],
        bullets: [
          "Week 1 discovery maps where data is currently re-entered and which legacy tools should stay connected.",
          "Weeks 2–3 lock the shared data model, role-based permissions matrix and screen blueprints before production coding.",
          "14-day sprints deliver working modules with automated tests and data validation before cutover.",
        ],
      },
    ],
    takeaway:
      "Evaluating whether to customise an existing system or build a focused ERP core? Share your highest-friction workflow for a written scope and quote.",
  },
  {
    slug: "native-vs-flutter-mobile-app-development",
    title: "Native (Swift / Kotlin) vs. Cross-Platform (Flutter) for Business Apps",
    seoTitle: "Native vs. Flutter App Development",
    description:
      "Practical trade-offs between native iOS/Android engineering and Flutter cross-platform builds for customer apps and field operations.",
    tldr: "Cross-platform Flutter ships iOS and Android from one shared codebase for most customer and field-operations apps, while native Swift and Kotlin make sense when deep OS hardware APIs or platform-specific ergonomics lead.",
    category: "Mobile Engineering",
    publishedAt: "2026-12-25",
    keywords: [
      "native vs Flutter mobile app",
      "Flutter app development Sri Lanka",
      "iOS and Android development Colombo",
      "enterprise field operations app",
    ],
    servicePath: "/services/mobile-app-development",
    serviceTitle: "Mobile App Development",
    comparison: {
      title: "Native (Swift / Kotlin) vs. cross-platform (Flutter)",
      intro: "Choosing the right mobile architecture for delivery speed, offline support and long-term maintenance.",
      columns: ["Criteria", "Native (Swift / Kotlin)", "Cross-platform (Flutter)"],
      rows: [
        [
          "Codebases",
          "Separate iOS and Android repositories for platform-specific fidelity",
          "Single codebase delivering native-compiled iOS and Android apps",
        ],
        [
          "Feature parity",
          "Immediate access to the newest Apple and Google OS hardware APIs",
          "Consistent features, design and releases across both platforms simultaneously",
        ],
        [
          "Delivery speed",
          "Two parallel platform builds when teams or hardware needs diverge",
          "Faster time to market and lower ongoing maintenance cost",
        ],
        [
          "Best fit",
          "Deep device hardware integrations or platform-exclusive experiences",
          "Most customer portals, commerce apps and field-service workflows",
        ],
      ],
    },
    sections: [
      {
        heading: "When Flutter is the pragmatic default",
        paragraphs: [
          "For customer portals, commerce apps, booking flows and field-operations tools, maintaining two separate codebases often doubles QA effort and delays feature parity between iOS and Android.",
          "Flutter compiles to native ARM code on both platforms while letting one senior team share state management, offline caching, push notifications and REST/GraphQL API integration.",
        ],
      },
      {
        heading: "When native Swift or Kotlin earns its keep",
        paragraphs: [
          "When an application depends heavily on low-level Bluetooth peripherals, background location/OS services, specialised camera pipelines or strict platform-specific UI conventions, native Swift and Kotlin avoid bridge complexity.",
        ],
        bullets: [
          "Both tracks still follow the same backend discipline: documented API contracts, role-based auth and CI/CD release pipelines.",
          "App Store and Google Play compliance, crash reporting and release signing are planned from sprint one.",
        ],
      },
    ],
    takeaway:
      "Planning an iOS and Android launch or modernising a field app? Talk through your hardware and timeline constraints with our mobile engineering team.",
  },
  {
    slug: "phased-modernisation-vs-big-bang-rewrite",
    title: "Legacy Modernisation: Phased Rollout vs. Big-Bang Rewrite",
    seoTitle: "Phased Modernisation vs. Rewrite",
    description:
      "Why phased strangler-pattern modernisation lowers operational risk compared with big-bang legacy software rewrites.",
    tldr: "Phased modernisation replaces high-pain workflows step by step while keeping existing operations running, avoiding the multi-quarter freeze and cutover risk of a big-bang rewrite.",
    category: "Digital Transformation",
    publishedAt: "2026-12-25",
    keywords: [
      "phased software modernisation",
      "legacy system rewrite vs phased",
      "digital transformation Sri Lanka",
      "strangler fig pattern enterprise",
    ],
    servicePath: "/services/digital-transformation",
    serviceTitle: "Digital Transformation",
    comparison: {
      title: "Phased modernisation vs. big-bang rewrite",
      intro: "Comparing business continuity, delivery risk and ROI across both transformation paths.",
      columns: ["Criteria", "Phased modernisation (Calcify)", "Big-bang rewrite"],
      rows: [
        [
          "Risk profile",
          "Low — existing operations keep running throughout each milestone",
          "High — a single high-stakes cutover after months of hidden work",
        ],
        [
          "First ROI",
          "Immediate automation of manual bottlenecks in early sprints",
          "Zero operational return until the entire system ships",
        ],
        [
          "Team adoption",
          "Gradual rollout with staff training per capability",
          "Steep training curve across every department at once",
        ],
        [
          "Adaptability",
          "Roadmap adjusts based on real usage after every phase",
          "Requirements are locked long before real users touch the software",
        ],
      ],
    },
    sections: [
      {
        heading: "Why big-bang rewrites stall",
        paragraphs: [
          "Rebuilding an entire multi-year system behind closed doors forces teams to freeze new business features while trying to rediscover undocumented edge cases. By cutover day, business requirements have often moved on.",
        ],
      },
      {
        heading: "How phased modernisation ships value early",
        paragraphs: [
          "We map existing systems and manual workarounds first, then introduce clean API boundaries and automated replacements module by module:",
        ],
        bullets: [
          "Target the highest-friction manual bottleneck or unstable integration first.",
          "Run dual-write or verified data-sync bridges so existing tools stay reliable during transition.",
          "Deliver live 14-day sprint increments with staff onboarding and monitoring built in.",
        ],
      },
    ],
    takeaway:
      "Need to retire spreadsheets or brittle legacy software without halting operations? Request a phased modernisation roadmap.",
  },
  {
    slug: "colombo-software-engineering-for-australian-and-global-teams",
    title: "Working with a Colombo Software Studio from Australia, the UK & US",
    seoTitle: "Colombo Engineering for Global Teams",
    description:
      "How Australian, UK, US and Sri Lankan organisations collaborate with Calcify International in 14-day sprints with timezone overlap and zero handoffs.",
    tldr: "Operating from Colombo (UTC+5:30), Calcify International provides daily working overlap with Australian (AWST/AEST/AEDT), UK and US East Coast teams, pairing senior zero-handoff engineers with 14-day demoed sprints.",
    category: "Global Delivery · GEO",
    publishedAt: "2026-12-25",
    keywords: [
      "software development Australia Sri Lanka",
      "Colombo software studio remote",
      "custom software engineers UTC+5:30",
      "Australian Privacy Act compliant software",
    ],
    servicePath: "/services/web-development",
    serviceTitle: "Web Development",
    sections: [
      {
        heading: "Timezone overlap without account-manager layers",
        paragraphs: [
          "Remote software projects fail when requirements pass through sales reps and layers of middle management before reaching the people writing code. At Calcify International, the senior engineers in your Week 1 discovery call are the engineers building and supporting your platform.",
          "From Colombo (Asia/Colombo, UTC+5:30), our schedule overlaps naturally with Australian business hours (AWST UTC+8, AEST UTC+10, AEDT UTC+11), UK/European mornings, and US East Coast early mornings.",
        ],
      },
      {
        heading: "Privacy, cloud regions and transparent sprint cadence",
        paragraphs: [
          "Every international build is structured around verifiable engineering and compliance practices:",
        ],
        bullets: [
          "Written scope, timeline, team plan and quote after an initial discovery call—with no obligation.",
          "14-day sprint rhythm with live software demos, automated QA checks and code review on every change.",
          "Cloud deployment in your preferred region—including AWS Sydney (ap-southeast-2), Azure Australia East, GCP or EU/US regions.",
          "Privacy practices aligned with Sri Lanka's PDPA, UK/EU GDPR and Australia's Privacy Act.",
        ],
      },
    ],
    takeaway:
      "Hiring a senior remote team in Australia, the UK, US or Sri Lanka? Explore our Australia delivery overview or send a project brief.",
  },
  {
    slug: "custom-software-development-cost-sri-lanka",
    title: "What Does Custom Software Development Cost? A Buyer's Guide for Sri Lanka and Offshore Teams",
    seoTitle: "Custom Software Development Cost",
    description:
      "What drives the cost of custom software, ERP and app projects in Sri Lanka, fixed-price vs. sprint pricing, and how to get a quote you can trust.",
    tldr: "Custom software cost is driven by scope (screens, roles and workflows), integrations, data migration, compliance needs and team seniority. A short discovery phase that produces a written scope is the most reliable way to turn a rough budget into a firm quote.",
    category: "Planning & Budget",
    publishedAt: "2026-12-26",
    keywords: [
      "custom software development cost Sri Lanka",
      "ERP development cost",
      "mobile app development cost Sri Lanka",
      "software development pricing Colombo",
      "offshore software development cost",
    ],
    servicePath: "/services/erp-development",
    serviceTitle: "ERP System Development",
    comparison: {
      title: "Fixed price vs. sprint-based (time & materials) pricing",
      intro: "The two common ways software projects are priced, and when each one protects your budget.",
      columns: ["Criteria", "Fixed price", "Sprint-based"],
      rows: [
        [
          "Best fit",
          "Well-defined scope agreed in writing before the build starts",
          "Evolving products where priorities change as users give feedback",
        ],
        [
          "Budget certainty",
          "One agreed price for the agreed scope; changes go through a change request",
          "Predictable cost per two-week sprint; total depends on how many sprints you run",
        ],
        [
          "Flexibility",
          "Lower: new ideas wait for a change request or a later phase",
          "Higher: the backlog is re-prioritised every sprint",
        ],
        [
          "Risk to watch",
          "Vague scope gets padded with contingency or causes disputes later",
          "Without a clear roadmap, scope can drift sprint after sprint",
        ],
      ],
    },
    sections: [
      {
        heading: "The five things that drive the price",
        paragraphs: [
          "Two projects that sound alike ('an inventory system', 'a booking app') can differ several times over in effort. The difference almost always comes from the same five drivers:",
        ],
        bullets: [
          "Scope: the number of user roles, screens, workflows and approval steps. A single-role app is far simpler than a multi-branch system with managers, approvers and auditors.",
          "Integrations: every connection to accounting, banking, payment gateways, couriers or legacy systems adds design, testing and failure handling.",
          "Data migration: moving years of records out of spreadsheets or an old system, cleaning them and validating balances is real work that is often left out of early estimates.",
          "Compliance and security: privacy laws (Sri Lanka's PDPA, GDPR, Australia's Privacy Act), audit trails, role-based access and penetration testing all add effort, and none of them should be optional.",
          "Platforms and polish: web only, or web plus iOS and Android; a standard admin interface, or a fully custom-designed customer experience.",
        ],
      },
      {
        heading: "Why Sri Lanka is cost-effective without being the cheapest",
        paragraphs: [
          "Sri Lankan engineering teams typically cost less than teams in Australia, the UK or the US, with strong English and a time zone (UTC+5:30) that overlaps with Asia-Pacific, European and US East Coast working hours.",
          "The cheapest quote is rarely the cheapest project. Rework, missed integrations and unmaintainable code cost more than the difference between quotes. Compare what is included: discovery, testing, code review, deployment, documentation and post-launch support.",
        ],
      },
      {
        heading: "How to get a quote you can rely on",
        paragraphs: [
          "A reliable quote comes from a short, structured discovery rather than a one-paragraph brief. In our process, Week 1 maps your workflows, users and integrations, and Weeks 2–3 agree the data model and screen blueprints. The written scope, timeline, team plan and price follow from that.",
        ],
        bullets: [
          "Share the problem, not just the feature list: what is slow, manual or error-prone today.",
          "List every system the software must talk to, and who owns each one.",
          "Say what must be live first. A phased plan that ships the highest-friction workflow early spreads cost and proves value sooner.",
          "Ask what support, hosting and maintenance will cost after launch, so the total cost of ownership is clear.",
        ],
      },
    ],
    takeaway:
      "Have a rough budget and a problem to solve? Send a short brief and we'll come back with a written scope, timeline and quote — no obligation.",
  },
  {
    slug: "outsourcing-software-development-sri-lanka-vs-india-vietnam",
    title: "Outsourcing Software Development: Sri Lanka vs. India, Vietnam and the Philippines",
    seoTitle: "Sri Lanka vs. India for Outsourcing",
    description:
      "Sri Lanka, India, Vietnam and the Philippines compared for offshore software development: time zones, communication, team model and choosing a partner.",
    tldr: "India offers the largest scale, Vietnam and the Philippines suit East Asian and US hours respectively, and Sri Lanka offers senior, English-speaking boutique teams with a UTC+5:30 time zone that overlaps Australia, Europe and the Middle East. The partner's seniority and process matter more than the country.",
    category: "Offshore Delivery",
    publishedAt: "2026-12-26",
    keywords: [
      "outsourcing software development Sri Lanka",
      "Sri Lanka vs India software development",
      "offshore development team Sri Lanka",
      "hire software developers Sri Lanka",
      "nearshore vs offshore Australia",
    ],
    servicePath: "/services/web-development",
    serviceTitle: "Web Development",
    comparison: {
      title: "Offshore destinations at a glance",
      intro: "General characteristics of each market. Individual companies vary widely, so assess each partner on its own merits.",
      columns: ["Criteria", "Sri Lanka", "India · Vietnam · Philippines"],
      rows: [
        [
          "Time zone",
          "UTC+5:30: same-day overlap with Australia, the Gulf, Europe and US East Coast mornings",
          "India UTC+5:30; Vietnam UTC+7; Philippines UTC+8 (strong overlap with Australia and East Asia)",
        ],
        [
          "Market shape",
          "Smaller market with many senior-led boutique firms and direct engineer access",
          "India: very large scale and many large vendors; Vietnam and the Philippines: fast-growing mid-sized markets",
        ],
        [
          "Communication",
          "English is widely used in business and engineering",
          "Strong English in India and the Philippines; varies more by company in Vietnam",
        ],
        [
          "Best fit",
          "Businesses that want one senior team owning the product end to end",
          "Large programmes needing big teams fast, or specific regional time-zone needs",
        ],
      ],
    },
    sections: [
      {
        heading: "Choose the team before the country",
        paragraphs: [
          "Every offshore market has excellent engineers and poor vendors. The outcome of your project depends far more on who writes the code, how requirements reach them and how quality is checked than on the flag on the office.",
          "The common failure pattern is layers: a salesperson sells, an account manager relays, and junior developers you never meet build. Ask who will actually be on your project and whether you can talk to them directly.",
        ],
      },
      {
        heading: "Why teams pick Sri Lanka",
        paragraphs: [
          "Sri Lanka's software industry is smaller than India's, which is part of the appeal for many buyers: more boutique, senior-led firms where the architects in the first call stay on the build.",
          "The UTC+5:30 time zone gives a working-day overlap with Australia (AWST, AEST and AEDT), Gulf states, the UK and Europe, and US East Coast mornings, so questions get answered the same day.",
        ],
      },
      {
        heading: "Questions to ask any offshore partner",
        paragraphs: ["Use these whatever country you are considering:"],
        bullets: [
          "Who exactly will work on my project, and how senior are they?",
          "How often will I see working software? (Every two weeks is a good standard.)",
          "How is code reviewed and tested before it reaches me?",
          "Who owns the code and the cloud accounts? (It should be you.)",
          "How do you handle privacy laws such as GDPR, Australia's Privacy Act or Sri Lanka's PDPA?",
          "What happens after launch: support hours, response times and cost?",
        ],
      },
    ],
    takeaway:
      "Comparing offshore partners? Talk directly to the senior engineers who would build your platform, and get a written scope before you commit.",
  },
  {
    slug: "odoo-vs-custom-erp",
    title: "Odoo vs. Custom ERP: When a Configurable Suite Is Enough and When to Build",
    seoTitle: "Odoo vs. Custom ERP",
    description:
      "How growing businesses choose between Odoo and a custom-built ERP: process fit, per-user licensing, customisation limits and long-term ownership.",
    tldr: "Odoo is a strong choice when your processes are close to standard and you can adapt to its modules. A custom ERP pays off when core workflows are what make your business different, when heavy customisation would fight the suite, or when per-user licensing grows faster than the value it adds.",
    category: "ERP Architecture",
    publishedAt: "2026-12-26",
    keywords: [
      "Odoo vs custom ERP",
      "Odoo alternative Sri Lanka",
      "custom ERP development Sri Lanka",
      "ERP for manufacturing and distribution",
      "ERP customisation cost",
    ],
    servicePath: "/services/erp-development",
    serviceTitle: "ERP System Development",
    comparison: {
      title: "Odoo vs. custom ERP",
      intro: "A side-by-side view of a modular ERP suite and an ERP built around your own workflows.",
      columns: ["Criteria", "Custom ERP", "Odoo (modular suite)"],
      rows: [
        [
          "Process fit",
          "Modelled on your actual workflows, approvals and reports",
          "Standard modules; you adapt processes or customise the suite",
        ],
        [
          "Speed to start",
          "Phased: the first high-value workflow typically goes live within a few months",
          "Fast for standard setups using built-in modules",
        ],
        [
          "Licensing",
          "No per-user licence fees; you pay for development and hosting",
          "Free Community edition; Enterprise edition is licensed per user",
        ],
        [
          "Customisation",
          "Unlimited, because the system is yours",
          "Possible through custom modules, but heavy changes complicate upgrades",
        ],
        [
          "Upgrades",
          "You control when and what changes",
          "Regular version upgrades; custom modules may need rework each time",
        ],
      ],
    },
    sections: [
      {
        heading: "When Odoo is the sensible choice",
        paragraphs: [
          "Odoo covers accounting, inventory, sales, purchasing, HR and more out of the box. If your processes look like most businesses in your industry, configuring Odoo is usually faster and cheaper than building from scratch.",
        ],
        bullets: [
          "Single company or a few branches with standard approval rules.",
          "Your team is willing to adapt its processes to the suite's way of working.",
          "Customisation needs are light: a few fields, reports and simple automations.",
        ],
      },
      {
        heading: "When a custom ERP pays off",
        paragraphs: [
          "The tipping point usually arrives when the workflows that make your business competitive are exactly the ones the suite handles poorly, such as multi-step approvals across departments, industry-specific costing, or deep integration with legacy and banking systems.",
          "Heavy customisation of any packaged ERP creates a hidden cost: every upgrade risks breaking your custom code. At that point you are maintaining a custom system anyway, with the suite's constraints on top.",
        ],
        bullets: [
          "Staff keep spreadsheets alongside the ERP to cover gaps.",
          "Per-user licences are rising with headcount, including for occasional approvers.",
          "Upgrades are postponed because custom modules would break.",
        ],
      },
      {
        heading: "A middle path: start with the biggest bottleneck",
        paragraphs: [
          "You don't have to replace everything at once. Many businesses keep their accounting package and build a custom system for the operational core (production, distribution, approvals or field work), connected to the accounting system through APIs. This delivers value early and limits risk.",
        ],
      },
    ],
    takeaway:
      "Outgrowing Odoo or deciding between a suite and a custom build? We'll map your workflows and give you an honest recommendation, even if that's to stay on the suite.",
  },
  {
    slug: "how-long-does-it-take-to-build-an-app",
    title: "How Long Does It Take to Build a Web or Mobile App? A Realistic Timeline",
    seoTitle: "How Long Does an App Take to Build?",
    description:
      "A realistic timeline for building a web or mobile app, from discovery and design to sprints, app-store review and launch, and what speeds it up.",
    tldr: "A focused first release of a business web or mobile app typically takes around three to six months: about a week of discovery, two to three weeks of architecture and design, then two-week build sprints, testing and launch. Integrations, data migration and unclear decisions are what usually stretch timelines.",
    category: "Planning & Budget",
    publishedAt: "2026-12-26",
    keywords: [
      "how long to build an app",
      "app development timeline",
      "mobile app development Sri Lanka",
      "MVP development timeline",
      "web application development time",
    ],
    servicePath: "/services/mobile-app-development",
    serviceTitle: "Mobile App Development",
    sections: [
      {
        heading: "The phases of a typical build",
        paragraphs: [
          "Every project is different, but well-run builds follow the same rhythm. Here is how ours runs:",
        ],
        bullets: [
          "Discover (Week 1): workshops to map users, workflows, integrations and the numbers that matter.",
          "Architect (Weeks 2–3): data model, integrations and screen blueprints agreed before production code is written.",
          "Build (two-week sprints): working software demoed every sprint, with automated tests and code review on every change.",
          "Launch: release, data migration and training. Mobile apps also need App Store and Google Play review, which usually takes a few days but should be planned for.",
          "Scale (ongoing): monitoring, support and a roadmap of improvements driven by real usage.",
        ],
      },
      {
        heading: "What a realistic first release looks like",
        paragraphs: [
          "A first release (often called an MVP) should do one job very well for one group of users. For many business apps that means roughly three to six months from kickoff to launch.",
          "Larger platforms with several user roles, complex integrations or a full ERP scope take longer, which is why we recommend phasing: launch the highest-value workflow first, then add modules every few sprints.",
        ],
      },
      {
        heading: "What slows projects down, and what speeds them up",
        paragraphs: ["Timelines rarely slip because of coding speed. They slip because of decisions and dependencies."],
        bullets: [
          "Slower: waiting on access to third-party systems, unclear ownership of decisions, scope added mid-sprint, and data migration left until the end.",
          "Faster: one decision-maker who joins sprint demos, integrations and data access sorted in the first weeks, and a ruthless first-release scope.",
          "Cross-platform frameworks such as Flutter ship iOS and Android from one codebase, which usually shortens mobile timelines compared with two native builds.",
        ],
      },
    ],
    takeaway:
      "Have a launch date in mind? Tell us what you need live first and we'll give you a written timeline and quote you can plan around.",
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
