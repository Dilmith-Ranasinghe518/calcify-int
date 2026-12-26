import { getWorkBySlug, work } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "Concept Study — Calcify International";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getWorkBySlug(slug);
  return renderCalcifyOgCard({
    eyebrow: study ? `${study.kind === "concept" ? "CONCEPT STUDY" : "CASE STUDY"} · ${study.category.toUpperCase()}` : "WORK",
    heading: study?.title ?? "Platforms we build",
    summary: study?.body ?? "Concept studies from Calcify International in Colombo, Sri Lanka.",
    footer: study ? `${study.stack.join(" · ")} · Calcify International` : undefined,
  });
}
