import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SubHero from "@/components/pages/SubHero";
import ClosingCta from "@/components/home/ClosingCta";
import ConceptVisual from "@/components/home/ConceptVisual";
import Spotlight from "@/components/motion/Spotlight";
import Reveal from "@/components/ui/Reveal";
import { brand, work } from "@/lib/content";
import { breadcrumbSchema, pageMetadata, SITE_URL, webPageSchema } from "@/lib/site";
import styles from "@/components/pages/pages.module.css";

const title = `Work & Concept Studies | ${brand.name}`;
const description =
  "How Calcify International approaches banking, healthcare AI, smart city and commerce platforms: architecture, delivery plan and stack for each.";

export const metadata = pageMetadata("/work", title, description, {
  url: `${SITE_URL}/work/opengraph-image`,
  alt: "Work & Concept Studies — Calcify International",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...webPageSchema("CollectionPage", "/work", title, description),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: work.map((w, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/work/${w.slug}`,
          name: w.title,
        })),
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
    ]),
  ],
};

const kindLabel = (kind: "concept" | "case-study") => (kind === "concept" ? "Concept study" : "Case study");

export default function WorkIndexPage() {
  return (
    <div className="studio-subpage">
      <JsonLd data={schema} />
      <SubHero
        index="01"
        eyebrow="Work"
        label="Platforms we build"
        lines={["Platforms", <em key="em">we build.</em>]}
        intro="Concept studies of the kinds of systems we're set up to build: the problem, how we'd approach it, the architecture and the stack. Each one maps to a service we deliver today."
        aside={
          <Link href="/services" className="text-link">
            Explore all 9 services <span aria-hidden="true">↗</span>
          </Link>
        }
      />

      <section className={styles.block} data-lattice="grid">
        <div className="section-topline">
          <span>02 / Studies</span>
          <span>Concepts, not client case studies</span>
        </div>
        <div className={styles.detailGrid}>
          {work.map((item, i) => (
            <Reveal key={item.slug} delay={i * 70}>
              <Spotlight className={`${styles.detailCard} ${styles.studyCard}`}>
                <div className={`${styles.studyVisual} theme-dark`} aria-hidden="true">
                  <ConceptVisual kind={item.visual} />
                </div>
                <span className={styles.cardIndex}>
                  {kindLabel(item.kind)} · {item.category}
                </span>
                <h2 className="mt-4 text-xl font-medium tracking-tight text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                <div className="mt-6">
                  <Link href={`/work/${item.slug}`} className="text-link">
                    Read the {kindLabel(item.kind).toLowerCase()} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <ClosingCta index="03" />
    </div>
  );
}
