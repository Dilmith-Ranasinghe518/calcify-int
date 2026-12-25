import ContactPage from "@/components/pages/ContactPage";
import JsonLd from "@/components/JsonLd";
import { contactSteps, pageFaqs } from "@/lib/content";
import {
  breadcrumbSchema,
  faqSchema,
  howToSchema,
  ORGANIZATION_ID,
  pageMetadata,
  SITE_URL,
  webPageSchema,
} from "@/lib/site";

const title = "Discuss Your Software Project | Calcify International";
const description =
  "Contact Calcify International in Colombo to discuss your software project. Share your requirements for an ERP, AI, web, mobile or cloud project with our team.";

export const metadata = pageMetadata("/contact", title, description, {
  url: `${SITE_URL}/contact/opengraph-image`,
  alt: "Discuss Your Software Project — Calcify International",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...webPageSchema("ContactPage", "/contact", title, description),
      mainEntity: { "@id": ORGANIZATION_ID },
    },
    howToSchema(
      "/contact",
      "How to start a software project with Calcify International",
      "Three steps from sharing your brief to receiving a written scope, timeline and quote.",
      contactSteps.map((s) => ({ name: s.title, text: s.body })),
    ),
    faqSchema("/contact", pageFaqs.contact),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ],
};

export default function Contact() {
  return (
    <>
      <JsonLd data={schema} />
      <ContactPage />
    </>
  );
}
