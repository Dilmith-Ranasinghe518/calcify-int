import { getGuideBySlug, GUIDES } from "@/lib/guides";
import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "Engineering Guide — Calcify International";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  return renderCalcifyOgCard({
    eyebrow: guide?.category?.toUpperCase() ?? "ENGINEERING GUIDE",
    heading: guide?.seoTitle ?? "Engineering Guide",
    summary:
      guide?.tldr ??
      "Practical software architecture and delivery guides from Calcify International in Colombo, Sri Lanka.",
    footer: guide ? `${guide.serviceTitle} · Calcify International` : undefined,
  });
}
