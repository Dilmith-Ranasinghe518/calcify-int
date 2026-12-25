import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "Engineering Guides — Calcify International";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderCalcifyOgCard({
    eyebrow: "GUIDES · ARCHITECTURE & DELIVERY",
    heading: "Engineering decisions, compared clearly",
    summary:
      "Architecture guides on custom ERP vs. off-the-shelf, Flutter vs. native, phased modernisation, and Colombo–Australia remote delivery.",
  });
}
