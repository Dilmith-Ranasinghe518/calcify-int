import HomeExperience from "@/components/HomeExperience";
import JsonLd from "@/components/JsonLd";
import { pageFaqs, processSteps } from "@/lib/content";
import { faqSchema, howToSchema, pageMetadata, SITE_DESCRIPTION, webPageSchema } from "@/lib/site";

const title = "Software Development in Sri Lanka | Calcify International";

export const metadata = pageMetadata("/", title, SITE_DESCRIPTION);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema("WebPage", "/", title, SITE_DESCRIPTION),
    howToSchema(
      "/",
      "How Calcify International builds custom software",
      "Calcify International's five-stage software engineering process from Week 1 discovery to ongoing scale in 14-day sprints.",
      processSteps.map((s) => ({ name: s.name, time: s.time, text: s.body })),
    ),
    faqSchema("/", pageFaqs.home),
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={schema} />
      <HomeExperience />
    </>
  );
}
