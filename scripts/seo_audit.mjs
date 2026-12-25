#!/usr/bin/env node
/**
 * Zero-dependency SEO, GEO & AEO audit for calcify-int.
 * Run from repo root: node scripts/seo_audit.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const checks = [];

function check(name, pass, detail) {
  checks.push({ name, pass, detail });
}

function read(rel) {
  const full = path.join(root, rel);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
}

const site = read("src/lib/site.ts");
const nextConfig = read("next.config.ts");
const layout = read("src/app/layout.tsx");
const robots = read("src/app/robots.ts");
const sitemap = read("src/app/sitemap.ts");
const servicesPage = read("src/app/services/page.tsx");
const serviceDetail = read("src/app/services/[slug]/page.tsx");
const guidesIndex = read("src/app/guides/page.tsx");
const guideDetail = read("src/app/guides/[slug]/page.tsx");
const australiaPage = read("src/app/regions/australia/page.tsx");
const llms = read("src/lib/llms.ts");
const contactPage = read("src/components/pages/ContactPage.tsx");

check("Canonical SITE_URL uses https://www.calcifyint.com", Boolean(site?.includes("https://www.calcifyint.com")), "src/lib/site.ts");
check("Apex calcifyint.com 301 redirect configured", Boolean(nextConfig?.includes("calcifyint.com") && nextConfig?.includes("permanent: true")), "next.config.ts");
check("Root metadataBase & Organization schema", Boolean(layout?.includes("metadataBase") && layout?.includes("siteSchema")), "src/app/layout.tsx");
check("robots.ts allows Googlebot & AI search crawlers", Boolean(robots?.includes("OAI-SearchBot") && robots?.includes("PerplexityBot") && robots?.includes("ClaudeBot")), "src/app/robots.ts");
check("sitemap.ts includes /services, /guides, and /regions/australia", Boolean(sitemap?.includes("/services") && sitemap?.includes("/guides") && sitemap?.includes("/regions/australia")), "src/app/sitemap.ts");
check("llms.txt & llms-full.txt endpoints exist", Boolean(read("src/app/llms.txt/route.ts") && read("src/app/llms-full.txt/route.ts")), "src/app/llms*.txt/route.ts");
check("Markdown mirror routes include guides & Australia", Boolean(llms?.includes("/guides") && llms?.includes("/regions/australia")), "src/lib/llms.ts");
check("agent-permissions.json lists guides & Australia .md", Boolean(read("public/.well-known/agent-permissions.json")?.includes("/regions/australia.md")), "public/.well-known/agent-permissions.json");
check("Services index has CollectionPage + FAQPage schema", Boolean(servicesPage?.includes("CollectionPage") && servicesPage?.includes("faqSchema")), "src/app/services/page.tsx");
check("Service detail CTAs prefill interest with rel=nofollow", Boolean(serviceDetail?.includes("?interest=") && serviceDetail?.includes('rel="nofollow"')), "src/app/services/[slug]/page.tsx");
check("Contact form reads ?interest= chip prefill", Boolean(contactPage?.includes('get("interest")')), "src/components/pages/ContactPage.tsx");
check("Guides index & dynamic Article pages exist", Boolean(guidesIndex?.includes("ItemList") && guideDetail?.includes("Article")), "src/app/guides/**");
check("Australia GEO landing page exists with Service + FAQPage", Boolean(australiaPage?.includes("Australia") && australiaPage?.includes("faqSchema")), "src/app/regions/australia/page.tsx");
check(
  "Dedicated OpenGraph images across key routes",
  Boolean(
    read("src/app/opengraph-image.tsx") &&
      read("src/app/services/opengraph-image.tsx") &&
      read("src/app/about/opengraph-image.tsx") &&
      read("src/app/contact/opengraph-image.tsx") &&
      read("src/app/guides/opengraph-image.tsx") &&
      read("src/app/guides/[slug]/opengraph-image.tsx") &&
      read("src/app/regions/australia/opengraph-image.tsx") &&
      read("src/app/services/[slug]/opengraph-image.tsx"),
  ),
  "src/app/**/opengraph-image.tsx",
);

let failed = 0;
for (const c of checks) {
  const badge = c.pass ? "PASS" : "FAIL";
  console.log(`[${badge}] ${c.name} (${c.detail})`);
  if (!c.pass) failed += 1;
}

console.log(`\nSummary: ${checks.length - failed}/${checks.length} checks passed.`);
if (failed > 0) process.exitCode = 1;
