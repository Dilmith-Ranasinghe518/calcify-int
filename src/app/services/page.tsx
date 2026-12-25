import ServicesPage from "@/components/pages/ServicesPage";
import JsonLd from "@/components/JsonLd";
import { pageFaqs, services } from "@/lib/content";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceId, SITE_URL, webPageSchema } from "@/lib/site";

const title = "Software Development Services | Calcify International";
const description =
  "Explore custom ERP, web and mobile development, AI, cloud, cybersecurity, data analytics, QA and digital transformation services from Calcify International.";

export const metadata = pageMetadata("/services", title, description, {
  url: `${SITE_URL}/services/opengraph-image`,
  alt: "Software Development Services — Calcify International",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...webPageSchema("CollectionPage", "/services", title, description),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: services.map(({ path, title: name, description: desc }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": serviceId(path),
            name,
            description: desc,
            url: `${SITE_URL}${path}`,
          },
        })),
      },
    },
    faqSchema("/services", pageFaqs.services),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
  ],
};

export default function Services() {
  return (
    <>
      <JsonLd data={schema} />
      <ServicesPage />
    </>
  );
}
