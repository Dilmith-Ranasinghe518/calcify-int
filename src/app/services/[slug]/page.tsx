import Link from "next/link";
import { notFound } from "next/navigation";
import { brand, services, type Service } from "@/lib/content";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/sections/FaqSection";
import {
  AREA_SERVED,
  breadcrumbSchema,
  faqSchema,
  ORGANIZATION_ID,
  pageMetadata,
  serviceId,
  SITE_URL,
  webPageSchema,
} from "@/lib/site";
import styles from "@/components/pages/pages.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ path }) => ({ slug: path.slice("/services/".length) }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  const service = services.find(({ path }) => path === `/services/${slug}`);
  if (!service) notFound();
  return service;
}

const serviceTitle = (service: Service) =>
  `${service.seoName ?? service.title} in Sri Lanka | ${brand.name}`;

export async function generateMetadata({ params }: Props) {
  const service = await getService(params);
  return pageMetadata(service.path, serviceTitle(service), service.description, {
    url: `${SITE_URL}${service.path}/opengraph-image`,
    alt: `${service.title} in Sri Lanka — ${brand.name}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const related = services.filter(({ slug }) => service.related.includes(slug));
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: service.path },
  ];
  const url = `${SITE_URL}${service.path}`;
  const title = serviceTitle(service);
  const interest = service.title.replace(" Development", "").replace(" Services", "");
  const contactHref = `/contact?interest=${encodeURIComponent(interest)}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageSchema("WebPage", service.path, title, service.description),
        mainEntity: { "@id": serviceId(service.path) },
      },
      {
        "@type": "Service",
        "@id": serviceId(service.path),
        name: service.title,
        serviceType: service.title,
        description: service.summary,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: AREA_SERVED,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title} capabilities`,
          itemListElement: service.capabilities.map(({ title: name, body }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description: body },
          })),
        },
      },
      faqSchema(service.path, service.faqs),
      breadcrumbSchema(breadcrumbs),
    ],
  };

  return (
    <article className="studio-subpage">
      <JsonLd data={schema} />
      <header className={styles.detailHero} data-lattice="calm">
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumbs}>
            {breadcrumbs.slice(0, -1).map(({ name, path }) => (
              <li key={path}>
                <Link href={path}>{name}</Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page">{service.title}</li>
          </ol>
        </nav>
        <span className={styles.detailLocation}>Colombo, Sri Lanka · Worldwide delivery</span>
        <h1 className={styles.detailTitle}>{service.title}</h1>
        <p className={styles.detailLead}>{service.summary}</p>
        <p>{service.body}</p>
        <Link href={contactHref} rel="nofollow" className="btn btn-primary">
          Discuss your project <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className={styles.detailSection} data-lattice="grid">
        <h2>What we can help with</h2>
        <div className={styles.detailGrid}>
          {service.capabilities.map(({ title: capTitle, body }) => (
            <div className={styles.detailCard} key={capTitle}>
              <h3>{capTitle}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>How we approach the work</h2>
        <p>{service.approach}</p>
        <div className={styles.detailMetaGrid}>
          <div>
            <h3 className={styles.detailSubhead}>Typical stack</h3>
            <ul className={styles.detailStack}>
              {service.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.detailSubhead}>What you get</h3>
            <ul className={styles.detailDeliverables}>
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/about#how" className="text-link">
          How Calcify works <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>{service.comparison.title}</h2>
        <p>{service.comparison.intro}</p>
        <div className={styles.tableWrap}>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                {service.comparison.columns.map((col) => (
                  <th key={col} scope="col">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {service.comparison.rows.map(([label, col1, col2]) => (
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

      <FaqSection
        compact
        heading="Frequently asked"
        accent="questions."
        items={service.faqs}
      />

      <section className={styles.detailSection} data-lattice="calm">
        <div className={styles.detailCta}>
          <div>
            <h2>Start a {service.title.toLowerCase()} project</h2>
            <p>
              Delivered by senior engineers in {brand.location} ({brand.timezone}) working directly with teams in Sri
              Lanka and worldwide in 14-day sprints.
            </p>
          </div>
          <Link href={contactHref} rel="nofollow" className="btn btn-primary btn-lg">
            Request a scope & quote <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>Related services</h2>
        <ul className={styles.detailLinks}>
          {related.map(({ path, title: relTitle }) => (
            <li key={path}>
              <Link href={path} className="text-link">
                {relTitle} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/services" className="text-link">
              All 9 engineering services <span aria-hidden="true">↗</span>
            </Link>
          </li>
        </ul>
      </section>
    </article>
  );
}
