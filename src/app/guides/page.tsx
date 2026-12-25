import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SubHero from "@/components/pages/SubHero";
import ClosingCta from "@/components/home/ClosingCta";
import Spotlight from "@/components/motion/Spotlight";
import Reveal from "@/components/ui/Reveal";
import { GUIDES } from "@/lib/guides";
import { brand } from "@/lib/content";
import { breadcrumbSchema, pageMetadata, SITE_URL, webPageSchema } from "@/lib/site";
import styles from "@/components/pages/pages.module.css";

const title = `Engineering Guides | ${brand.name}`;
const description =
  "Architecture guides on custom ERP vs. off-the-shelf, native vs. Flutter, phased legacy modernisation, and remote engineering from Colombo for Australia, UK & US teams.";

export const metadata = pageMetadata("/guides", title, description, {
  url: `${SITE_URL}/guides/opengraph-image`,
  alt: "Engineering Guides — Calcify International",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...webPageSchema("CollectionPage", "/guides", title, description),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: GUIDES.map((g, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/guides/${g.slug}`,
          name: g.title,
        })),
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
    ]),
  ],
};

export default function GuidesIndexPage() {
  return (
    <div className="studio-subpage">
      <JsonLd data={schema} />
      <SubHero
        index="01"
        eyebrow="Guides"
        label="Architecture and delivery guides"
        lines={["Architecture and", <em key="em">delivery guides.</em>]}
        intro="Clear, side-by-side comparisons on ERP, mobile, legacy modernisation, and remote software delivery from Colombo, Sri Lanka for local and international teams."
        aside={
          <Link href="/services" className="text-link">
            Explore all 9 services <span aria-hidden="true">↗</span>
          </Link>
        }
      />

      <section className={styles.block} data-lattice="grid">
        <div className="section-topline">
          <span>02 / Index</span>
          <span>Architecture · Trade-offs · GEO</span>
        </div>
        <div className={styles.detailGrid}>
          {GUIDES.map((guide, i) => (
            <Reveal key={guide.slug} delay={i * 70}>
              <Spotlight className={styles.detailCard}>
                <span className={styles.cardIndex}>
                  0{i + 1} · {guide.category}
                </span>
                <h2 className="mt-4 text-xl font-medium tracking-tight text-ink">
                  {guide.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{guide.description}</p>
                <div className="mt-6">
                  <Link href={`/guides/${guide.slug}`} className="text-link">
                    Read guide <span aria-hidden="true">↗</span>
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
