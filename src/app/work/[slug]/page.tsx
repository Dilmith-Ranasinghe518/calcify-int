import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ConceptVisual from "@/components/home/ConceptVisual";
import { brand, getWorkBySlug, services, work } from "@/lib/content";
import { GUIDES } from "@/lib/guides";
import { breadcrumbSchema, ORGANIZATION_ID, pageMetadata, SITE_URL, webPageSchema } from "@/lib/site";
import styles from "@/components/pages/pages.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

async function getStudy(params: Props["params"]) {
  const { slug } = await params;
  const study = getWorkBySlug(slug);
  if (!study) notFound();
  return study;
}

const kindLabel = (kind: "concept" | "case-study") => (kind === "concept" ? "Concept study" : "Case study");

export async function generateMetadata({ params }: Props) {
  const study = await getStudy(params);
  const path = `/work/${study.slug}`;
  return pageMetadata(path, `${study.title} — ${kindLabel(study.kind)} | ${brand.name}`, study.description, {
    url: `${SITE_URL}${path}/opengraph-image`,
    alt: `${study.title} — ${brand.name}`,
  });
}

export default async function WorkStudyPage({ params }: Props) {
  const study = await getStudy(params);
  const path = `/work/${study.slug}`;
  const url = `${SITE_URL}${path}`;
  const label = kindLabel(study.kind);
  const service = services.find((s) => s.path === study.servicePath);
  const serviceTitle = service?.title ?? "our services";
  const relatedGuides = GUIDES.filter((g) => g.servicePath === study.servicePath).slice(0, 2);
  const otherStudies = work.filter((w) => w.slug !== study.slug);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: study.title, path },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      webPageSchema("WebPage", path, `${study.title} — ${label} | ${brand.name}`, study.description),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: `${study.title}: ${label.toLowerCase()}`,
        description: study.description,
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        mainEntityOfPage: url,
        articleSection: study.category,
        keywords: [...study.stack, study.category].join(", "),
        image: `${url}/opengraph-image`,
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
            <li aria-current="page">{study.title}</li>
          </ol>
        </nav>
        <span className={styles.detailLocation}>
          {label} · {study.category}
        </span>
        <h1 className={styles.detailTitle}>{study.title}</h1>
        <p className={styles.detailLead}>{study.body}</p>
        {study.kind === "concept" && (
          <p className={styles.studyNote}>
            This is a concept study: how we would design and deliver this kind of platform. It is not a client project.
          </p>
        )}
        {study.client && <p className={styles.studyNote}>Client: {study.client}</p>}
        <div className={`${styles.studyVisual} ${styles.studyVisualHero} theme-dark`} aria-hidden="true">
          <ConceptVisual kind={study.visual} />
        </div>
      </header>

      {study.results && study.results.length > 0 && (
        <section className={styles.detailSection} data-lattice="calm">
          <h2>Results</h2>
          <dl className={styles.studyResults}>
            {study.results.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className={styles.detailSection} data-lattice="calm">
        <h2>The challenge</h2>
        {study.challenge.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>{study.kind === "concept" ? "How we would approach it" : "How we approached it"}</h2>
        <div className={styles.studyApproach}>
          {study.approach.map((step, i) => (
            <div key={step.heading}>
              <span className={styles.cardIndex}>0{i + 1}</span>
              <h3>{step.heading}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>Architecture</h2>
        <div className={styles.detailMetaGrid}>
          <div>
            <h3 className={styles.detailSubhead}>Building blocks</h3>
            <ul className={styles.detailDeliverables}>
              {study.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.detailSubhead}>Typical stack</h3>
            <ul className={styles.detailStack}>
              {study.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <h3 className={`${styles.detailSubhead} mt-8`}>
              {study.kind === "concept" ? "What it is designed to achieve" : "Outcomes"}
            </h3>
            <ul className={styles.detailDeliverables}>
              {study.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <div className={styles.detailCta}>
          <div>
            <h2>Building something like this?</h2>
            <p>
              Tell us about your platform. We&apos;ll map the workflows and come back with a written scope, timeline and
              quote.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary btn-lg">
            Start a project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>Related services, guides &amp; studies</h2>
        <ul className={styles.detailLinks}>
          <li>
            <Link href={study.servicePath} className="text-link">
              {serviceTitle} <span aria-hidden="true">↗</span>
            </Link>
          </li>
          {relatedGuides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="text-link">
                {g.title} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
          {otherStudies.map((w) => (
            <li key={w.slug}>
              <Link href={`/work/${w.slug}`} className="text-link">
                {w.title} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
