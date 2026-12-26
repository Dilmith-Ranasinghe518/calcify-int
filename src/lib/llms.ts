import {
  brand,
  contactSteps,
  facts,
  pageFaqs,
  processSteps,
  services,
  work,
  type FaqItem,
  type Service,
} from "./content";
import { BUDGETS } from "./enquiry";
import type { Concept } from "./content";
import { GUIDES, getGuideBySlug, type Guide } from "./guides";
import { SITE_DESCRIPTION, SITE_URL } from "./site";

const abs = (path: string) => new URL(path, SITE_URL).href;
const mdUrl = (path: string) => (path === "/" ? abs("/index.md") : abs(`${path}.md`));

function formatFaqs(items: FaqItem[]) {
  return items.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n");
}

function formatServiceMarkdown(service: Service) {
  const related = services.filter((s) => service.related.includes(s.slug));
  const tableHeader = `| ${service.comparison.columns.join(" | ")} |\n| ${service.comparison.columns.map(() => "---").join(" | ")} |`;
  const tableRows = service.comparison.rows.map((r) => `| ${r.join(" | ")} |`).join("\n");

  return `# ${service.title} — ${brand.name}

> ${service.summary}

- Canonical URL: ${abs(service.path)}
- Studio Location: ${brand.location} (${brand.timezone}), serving Sri Lanka and clients worldwide
- Contact: ${brand.email} · ${brand.phone} · ${abs("/contact")}

## What We Can Help With
${service.capabilities.map((c) => `- **${c.title}**: ${c.body}`).join("\n")}

## How We Approach the Work
${service.approach}

## Typical Stack & Deliverables
- **Stack**: ${service.stack.join(", ")}
- **Deliverables**:
${service.deliverables.map((d) => `  - ${d}`).join("\n")}

## ${service.comparison.title}
${service.comparison.intro}

${tableHeader}
${tableRows}

## Frequently Asked Questions
${formatFaqs(service.faqs)}

## Related Services
${related.map((s) => `- [${s.title}](${abs(s.path)}) ([Markdown](${mdUrl(s.path)}))`).join("\n")}
`;
}

export function buildLlmsTxt(): string {
  return `# ${brand.name}

> ${SITE_DESCRIPTION}

- Location: ${brand.location} (${brand.timezone}) — serving Sri Lanka, APAC, UK/EU, US and worldwide
- Engagement status: Taking on a small number of founding clients with senior engineers from discovery through post-launch support (no published client case studies yet; platforms shown under Work are capability concepts)
- Typical project budgets: ${BUDGETS.join(" · ")}
- Contact: ${brand.email} · ${brand.phone} · ${abs("/contact")}

## Core Pages
- [Home](${abs("/")}) ([Markdown](${mdUrl("/")})) — Overview of engineering studio, delivery workflow, concept platforms and FAQs
- [Services](${abs("/services")}) ([Markdown](${mdUrl("/services")})) — All 9 engineering disciplines under one roof
- [Engineering Guides](${abs("/guides")}) ([Markdown](${mdUrl("/guides")})) — Architecture and delivery guides
- [Work](${abs("/work")}) ([Markdown](${mdUrl("/work")})) — Concept studies of platforms we build (not client case studies)
- [Australia Delivery](${abs("/regions/australia")}) ([Markdown](${mdUrl("/regions/australia")})) — Colombo engineering with daily AEST/AWST overlap and Australian cloud/Privacy Act alignment
- [About](${abs("/about")}) ([Markdown](${mdUrl("/about")})) — Studio principles, zero-handoff team model and engagement facts
- [Contact](${abs("/contact")}) ([Markdown](${mdUrl("/contact")})) — Project brief process, direct email/phone/WhatsApp and enquiry form
- [Privacy Policy](${abs("/privacy")}) ([Markdown](${mdUrl("/privacy")})) — Data protection practices (Sri Lanka PDPA, GDPR, Australian Privacy Act)
- [Full Context (llms-full.txt)](${abs("/llms-full.txt")}) — Complete plain-Markdown site reference

## Engineering Guides
${GUIDES.map((g) => `- [${g.title}](${abs(`/guides/${g.slug}`)}) ([Markdown](${mdUrl(`/guides/${g.slug}`)})): ${g.tldr}`).join("\n")}

## Work: Concept Studies
${work.map((w) => `- [${w.title}](${abs(`/work/${w.slug}`)}) ([Markdown](${mdUrl(`/work/${w.slug}`)})): ${w.body}`).join("\n")}

## Services
${services
  .map((s) => `- [${s.title}](${abs(s.path)}) ([Markdown](${mdUrl(s.path)})): ${s.summary}`)
  .join("\n")}

## Engagement Facts
${facts.map((f) => `- ${f.value} — ${f.label}`).join("\n")}
`;
}

export function buildLlmsFullTxt(): string {
  return `# ${brand.name} — Complete Site Reference

> ${SITE_DESCRIPTION}

- Canonical Website: ${SITE_URL}/
- Studio Location: ${brand.location} (${brand.timezone})
- Regions Served: Sri Lanka, Australia, United Kingdom, United States, Asia-Pacific and Worldwide
- Direct Contact: ${brand.email} · ${brand.phone} · WhatsApp (${brand.whatsapp}) · Facebook (${brand.facebook})
- Honesty Notice: Calcify International is currently taking on a small number of founding clients and has no published client case studies yet. The platform architectures listed under "What We Build" are capability concepts, and engagement facts describe how every project is structured.

## Engagement Facts
${facts.map((f) => `- **${f.value}** — ${f.label}`).join("\n")}

## Delivery Process (How Calcify Works)
${processSteps.map((s, i) => `${i + 1}. **${s.name} (${s.time})**: ${s.body} (\`${s.artifact}\`)`).join("\n")}

## Concept Platforms (What We Build — Illustrative Concepts)
${work
  .map(
    (w) =>
      `- **${w.title}** (${w.category} → ${abs(w.servicePath)}): ${w.body} Typical stack: ${w.stack.join(", ")}.`,
  )
  .join("\n")}

## Core FAQs
${formatFaqs(pageFaqs.home)}

---

${services.map(formatServiceMarkdown).join("\n---\n\n")}

---

${GUIDES.map(formatGuideMarkdown).join("\n---\n\n")}
`;
}

function formatWorkMarkdown(w: Concept) {
  const label = w.kind === "concept" ? "Concept study (illustrative, not a client project)" : "Case study";
  return `# ${w.title} — ${label}

> ${w.body}

- Canonical URL: ${abs(`/work/${w.slug}`)}
- Category: ${w.category}
- Related service: ${abs(w.servicePath)}
- Typical stack: ${w.stack.join(", ")}
${w.client ? `- Client: ${w.client}\n` : ""}${w.results?.length ? `\n## Results\n${w.results.map((r) => `- **${r.value}** ${r.label}`).join("\n")}\n` : ""}
## The challenge
${w.challenge.join("\n\n")}

## Approach
${w.approach.map((a) => `### ${a.heading}\n${a.body}`).join("\n\n")}

## Architecture
${w.architecture.map((a) => `- ${a}`).join("\n")}

## ${w.kind === "concept" ? "What it is designed to achieve" : "Outcomes"}
${w.outcomes.map((o) => `- ${o}`).join("\n")}
`;
}

function formatGuideMarkdown(guide: Guide) {
  return `# ${guide.title} — ${brand.name}

> ${guide.tldr}

- Canonical URL: ${abs(`/guides/${guide.slug}`)}
- Category: ${guide.category}
- Related Service: ${guide.serviceTitle} (${abs(guide.servicePath)})

${guide.sections
  .map(
    (s) =>
      `## ${s.heading}\n${s.paragraphs.join("\n\n")}${s.bullets ? `\n\n${s.bullets.map((b) => `- ${b}`).join("\n")}` : ""}`,
  )
  .join("\n\n")}
`;
}

export function getMarkdownForSegments(segments: string[]): string | null {
  const path = segments.length === 0 ? "/" : `/${segments.join("/")}`;

  if (path === "/") {
    return `# ${brand.name} — Software Development in Sri Lanka

> ${SITE_DESCRIPTION}

- Canonical URL: ${abs("/")}
- Location: ${brand.location} (${brand.timezone}) · Serving Sri Lanka & Worldwide
- Contact: ${brand.email} · ${brand.phone} · ${abs("/contact")}

## Engagement Facts
${facts.map((f) => `- **${f.value}** — ${f.label}`).join("\n")}

## Nine Engineering Disciplines
${services.map((s) => `- [${s.title}](${abs(s.path)}): ${s.summary}`).join("\n")}

## Concept Platforms (Illustrative Capabilities, Not Case Studies)
${work.map((w) => `- **${w.title}** (${w.category}): ${w.body} Stack: ${w.stack.join(", ")}.`).join("\n")}

## Delivery Rhythm
${processSteps.map((s, i) => `${i + 1}. **${s.name} (${s.time})**: ${s.body}`).join("\n")}

## Frequently Asked Questions
${formatFaqs(pageFaqs.home)}
`;
  }

  if (path === "/services") {
    return `# Software Development Services — ${brand.name}

> Nine software engineering disciplines from ${brand.location} for businesses in Sri Lanka and worldwide.

- Canonical URL: ${abs("/services")}

${services.map((s) => `## ${s.title}\n${s.summary}\n\n${s.body}\n\nRead more: ${abs(s.path)}`).join("\n\n")}

## Frequently Asked Questions
${formatFaqs(pageFaqs.services)}
`;
  }

  if (path === "/about") {
    return `# About ${brand.name}

> ${brand.name} is a software engineering studio in ${brand.location}, partnering with businesses locally and worldwide. Strategy, design and engineering sit under one senior team taking on a small number of founding clients.

- Canonical URL: ${abs("/about")}

## Three Principles
- **Built around clarity**: We make complicated businesses easier to understand, operate and grow — the system should explain itself.
- **Senior people, start to finish**: The people in the first workshop are the people writing the code and supporting it after launch (zero handoffs).
- **Ready for scale**: Architecture, tests and monitoring designed for the next stage of your business.

## Engagement Facts
${facts.map((f) => `- **${f.value}** — ${f.label}`).join("\n")}

## Frequently Asked Questions
${formatFaqs(pageFaqs.about)}
`;
  }

  if (path === "/contact") {
    return `# Contact ${brand.name}

> Start a custom ERP, AI, web, mobile or cloud software project with Calcify International in ${brand.location} or remotely worldwide.

- Canonical URL: ${abs("/contact")}
- Email: ${brand.email}
- Phone: ${brand.phone}
- WhatsApp: ${brand.whatsapp}
- Hours & Timezone: ${brand.location} (${brand.timezone}) — collaborating across APAC, UK/EU & US timezones
- Rough enquiry budget options: ${BUDGETS.join(" · ")}

## What Happens Next
${contactSteps.map((s, i) => `${i + 1}. **${s.title}**: ${s.body}`).join("\n")}

## Frequently Asked Questions
${formatFaqs(pageFaqs.contact)}
`;
  }

  if (path === "/privacy") {
    return `# Privacy Policy — ${brand.name}

- Canonical URL: ${abs("/privacy")}
- Contact: ${brand.email} · ${brand.phone}

Calcify International is a software development company based in Colombo, Sri Lanka. We collect personal information submitted via our website contact form, Facebook and Instagram lead forms, direct emails/calls/WhatsApp messages, anti-spam technical signals (IP/reCAPTCHA v3), and optional Google Analytics (only with explicit cookie consent). We never sell personal information, retain enquiry details for up to 24 months after last contact (unless you become a client), and honour access, correction, deletion and consent withdrawal rights under Sri Lanka's PDPA, UK/EU GDPR and Australia's Privacy Act.
`;
  }

  const service = services.find((s) => s.path === path);
  if (service) return formatServiceMarkdown(service);

  if (path === "/guides") {
    return `# Engineering Guides — ${brand.name}

> Architecture and delivery guides from ${brand.location} for businesses in Sri Lanka, Australia and worldwide.

- Canonical URL: ${abs("/guides")}

${GUIDES.map((g) => `## ${g.title}\n${g.tldr}\n\nRead guide: ${abs(`/guides/${g.slug}`)}`).join("\n\n")}
`;
  }

  if (path === "/work") {
    return `# Work — ${brand.name}

> Concept studies of platforms ${brand.name} is set up to build. These are illustrative, not client case studies.

- Canonical URL: ${abs("/work")}

${work.map((w) => `## ${w.title} (${w.category})\n${w.body}\n\nRead study: ${abs(`/work/${w.slug}`)}`).join("\n\n")}
`;
  }

  if (path.startsWith("/work/")) {
    const w = work.find((x) => x.slug === path.slice("/work/".length));
    if (w) return formatWorkMarkdown(w);
  }

  if (path.startsWith("/guides/")) {
    const guide = getGuideBySlug(path.slice("/guides/".length));
    if (guide) return formatGuideMarkdown(guide);
  }

  if (path === "/regions/australia") {
    return `# Software Engineering for Australian Teams — ${brand.name}

> Senior custom ERP, web, mobile, AI and cloud engineering from ${brand.location} (${brand.timezone}) with daily AEST/AWST overlap, 14-day demoed sprints and Australian Privacy Act alignment.

- Canonical URL: ${abs("/regions/australia")}
- Cloud Regions: AWS Sydney (ap-southeast-2), Azure Australia East, Google Cloud Australia
- Contact: ${brand.email} · ${brand.phone} · ${abs("/contact")}
`;
  }

  return null;
}

export const MARKDOWN_STATIC_SLUGS: string[][] = [
  [],
  ["services"],
  ["guides"],
  ["work"],
  ["regions", "australia"],
  ["about"],
  ["contact"],
  ["privacy"],
  ...services.map((s) => s.path.slice(1).split("/")),
  ...GUIDES.map((g) => ["guides", g.slug]),
  ...work.map((w) => ["work", w.slug]),
];
