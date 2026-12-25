import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { brand } from "@/lib/content";
import { getGuideBySlug, GUIDES } from "@/lib/guides";
import {
  breadcrumbSchema,
  ORGANIZATION_ID,
  pageMetadata,
  SITE_URL,
  webPageSchema,
} from "@/lib/site";
import styles from "@/components/pages/pages.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Props["params"]) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: Props) {
  const guide = await getGuide(params);
  const path = `/guides/${guide.slug}`;
  return pageMetadata(path, `${guide.seoTitle} | ${brand.name}`, guide.description, {
    url: `${SITE_URL}${path}/opengraph-image`,
    alt: `${guide.title} — ${brand.name}`,
  });
}

export default async function GuideDetailPage({ params }: Props) {
  const guide = await getGuide(params);
  const path = `/guides/${guide.slug}`;
  const url = `${SITE_URL}${path}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.seoTitle, path },
  ];

  const interest = guide.serviceTitle.replace(" Development", "").replace(" Services", "");
  const contactHref = `/contact?interest=${encodeURIComponent(interest)}`;
  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      webPageSchema("WebPage", path, `${guide.seoTitle} | ${brand.name}`, guide.description),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        dateModified: guide.publishedAt,
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        mainEntityOfPage: url,
        articleSection: guide.category,
        keywords: guide.keywords.join(", "),
        image: `${SITE_URL}${path}/opengraph-image`,
      },
      breadcrumbSchema(breadcrumbs),
    ],
  };

  return (
    <article className="studio-subpage">
      <JsonLd data={schema} />
      <header className={styles.detailHero} data-lattice="calm">
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumbs}>
            {breadcrumbs.slice(0, -1).map(({ name, path: crumbPath }) => (
              <li key={crumbPath}>
                <Link href={crumbPath}>{name}</Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page">{guide.seoTitle}</li>
          </ol>
        </nav>
        <span className={styles.detailLocation}>{guide.category} · Colombo &amp; Worldwide</span>
        <h1 className={styles.detailTitle}>{guide.title}</h1>
        <p className={styles.detailLead}>{guide.tldr}</p>
        <Link href={guide.servicePath} className="text-link">
          Explore {guide.serviceTitle} <span aria-hidden="true">↗</span>
        </Link>
      </header>

      {guide.sections.map((section) => (
        <section className={styles.detailSection} key={section.heading} data-lattice="calm">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul className={styles.detailDeliverables}>
              {section.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {guide.comparison && (
        <section className={styles.detailSection} data-lattice="calm">
          <h2>{guide.comparison.title}</h2>
          <p>{guide.comparison.intro}</p>
          <div className={styles.tableWrap}>
            <table className={styles.comparisonTable}>
              <thead>
                <tr>
                  {guide.comparison.columns.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {guide.comparison.rows.map(([label, col1, col2]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{col1}</td>
                    <td>{col2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className={styles.detailSection} data-lattice="calm">
        <div className={styles.detailCta}>
          <div>
            <h2>Ready to scope your build?</h2>
            <p>{guide.takeaway}</p>
          </div>
          <Link href={contactHref} rel="nofollow" className="btn btn-primary btn-lg">
            Request a scope &amp; quote <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>More guides &amp; services</h2>
        <ul className={styles.detailLinks}>
          <li>
            <Link href={guide.servicePath} className="text-link">
              {guide.serviceTitle} <span aria-hidden="true">↗</span>
            </Link>
          </li>
          {otherGuides.map((other) => (
            <li key={other.slug}>
              <Link href={`/guides/${other.slug}`} className="text-link">
                {other.title} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guides" className="text-link">
              All architecture guides <span aria-hidden="true">↗</span>
            </Link>
          </li>
        </ul>
      </section>
    </article>
  );
}
