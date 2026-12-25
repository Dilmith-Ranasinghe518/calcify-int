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
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
