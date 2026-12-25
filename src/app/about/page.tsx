import AboutPage from "@/components/pages/AboutPage";
import JsonLd from "@/components/JsonLd";
import { pageFaqs, processSteps } from "@/lib/content";
import { breadcrumbSchema, faqSchema, howToSchema, pageMetadata, SITE_URL, webPageSchema } from "@/lib/site";

const title = "About Calcify International | Colombo Software Studio";
const description =
  "Meet Calcify International, a Colombo software studio bringing product strategy, design and engineering together for businesses in Sri Lanka and worldwide.";

export const metadata = pageMetadata("/about", title, description, {
  url: `${SITE_URL}/about/opengraph-image`,
  alt: "About Calcify International — Colombo Software Studio",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema("AboutPage", "/about", title, description),
    howToSchema(
      "/about",
      "How Calcify International delivers custom software",
      "Calcify's five-stage delivery model from discovery workshops to post-launch support.",
      processSteps.map((s) => ({ name: s.name, time: s.time, text: s.body })),
    ),
    faqSchema("/about", pageFaqs.about),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ],
};

export default function About() {
  return (
    <>
      <JsonLd data={schema} />
      <AboutPage />
    </>
  );
}
