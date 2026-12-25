import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/sections/FaqSection";
import { brand, services, type FaqItem } from "@/lib/content";
import {
  breadcrumbSchema,
  faqSchema,
  ORGANIZATION_ID,
  pageMetadata,
  SITE_URL,
  webPageSchema,
} from "@/lib/site";
import styles from "@/components/pages/pages.module.css";

const PATH = "/regions/australia";
const title = `Software Development for Australia | ${brand.name}`;
const description =
  "Senior custom ERP, AI, web, mobile and cloud engineering for Australian businesses—daily Colombo-to-AEST/AWST overlap, 14-day sprints and Privacy Act alignment.";

export const metadata = pageMetadata(PATH, title, description, {
  url: `${SITE_URL}${PATH}/opengraph-image`,
  alt: "Software Development for Australian Teams — Calcify International",
});

const AUSTRALIA_FAQS: FaqItem[] = [
  {
    question: "How do working hours overlap between Colombo and Australia?",
    answer:
      "Colombo runs on Asia/Colombo (UTC+5:30), giving Australian teams across Perth (AWST UTC+8), Brisbane/Sydney/Melbourne (AEST UTC+10 / AEDT UTC+11) several hours of daily real-time overlap for standups, reviews and sprint demos.",
  },
  {
    question: "Can Calcify deploy infrastructure in Australian cloud regions?",
    answer:
      "Yes. We provision cloud architecture in AWS Sydney (ap-southeast-2), Azure Australia East and Google Cloud Australia regions so your application data and backups remain inside Australia where required.",
  },
  {
    question: "How does Calcify handle data privacy for Australian businesses?",
    answer:
      "Our privacy and security practices address Australia's Privacy Act alongside Sri Lanka's PDPA and UK/EU GDPR, with role-based access controls, least-privilege permissions and encrypted data handling built in.",
  },
];

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Australia Delivery", path: PATH },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema("WebPage", PATH, title, description),
    {
      "@type": "Service",
      "@id": `${SITE_URL}${PATH}#service`,
      name: "Custom Software, ERP, AI & Cloud Engineering for Australia",
      serviceType: "Software Development",
      description,
      url: `${SITE_URL}${PATH}`,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: [{ "@type": "Country", name: "Australia" }],
    },
    faqSchema(PATH, AUSTRALIA_FAQS),
    breadcrumbSchema(breadcrumbs),
  ],
};

export default function AustraliaDeliveryPage() {
  return (
    <article className="studio-subpage">
      <JsonLd data={schema} />
      <header className={styles.detailHero} data-lattice="calm">
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumbs}>
            <li>
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
            </li>
            <li aria-current="page">Australia Delivery</li>
          </ol>
        </nav>
        <span className={styles.detailLocation}>Colombo (UTC+5:30) ↔ Sydney · Melbourne · Brisbane · Perth</span>
        <h1 className={styles.detailTitle}>Software engineering for Australian teams.</h1>
        <p className={styles.detailLead}>
          Partner directly with senior engineers—zero account-manager handoffs, daily Australian timezone overlap,
          14-day demoed sprints, and infrastructure deployed in Australian cloud regions.
        </p>
        <Link href="/contact" className="btn btn-primary">
          Start an Australian project <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className={styles.detailSection} data-lattice="grid">
        <h2>Why Australian founders &amp; operations teams work with Calcify</h2>
        <div className={styles.detailGrid}>
          <div className={styles.detailCard}>
            <h3>Daily AEST &amp; AWST overlap</h3>
            <p>
              Operating in UTC+5:30 gives you live overlap every business morning and afternoon across Perth,
              Adelaide, Brisbane, Sydney and Melbourne—without overnight ticket delays.
            </p>
          </div>
          <div className={styles.detailCard}>
            <h3>Senior engineers, start to finish</h3>
            <p>
              The engineers in your Week 1 discovery call design your architecture, write and review production code,
              and stay on for post-launch support.
            </p>
          </div>
          <div className={styles.detailCard}>
            <h3>Australian cloud &amp; Privacy Act alignment</h3>
            <p>
              Systems deploy cleanly to AWS Sydney (ap-southeast-2), Azure Australia East or GCP, with data handling
              practices documented under Australia&apos;s Privacy Act.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>Capabilities delivered in 14-day sprints</h2>
        <ul className={styles.detailLinks}>
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={s.path} className="text-link">
                {s.title} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FaqSection
        compact
        heading="Australia delivery"
        accent="questions."
        items={AUSTRALIA_FAQS}
      />

      <section className={styles.detailSection} data-lattice="calm">
        <div className={styles.detailCta}>
          <div>
            <h2>Scoping a build from Australia?</h2>
            <p>
              Share your goals and constraints—we&apos;ll schedule a discovery call during your business day and follow
              up with a written plan, timeline and quote.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary btn-lg">
            Discuss your project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </article>
  );
}
