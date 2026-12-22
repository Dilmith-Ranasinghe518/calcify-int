import { notFound } from "next/navigation";
import { getMarkdownForSegments, MARKDOWN_STATIC_SLUGS } from "@/lib/llms";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return MARKDOWN_STATIC_SLUGS.map((slug) => ({ slug }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug?: string[] }> },
) {
  const { slug = [] } = await context.params;
  const markdown = getMarkdownForSegments(slug);
  if (!markdown) notFound();

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
