import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "Work & Concept Studies — Calcify International";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderCalcifyOgCard({
    eyebrow: "WORK",
    heading: "Platforms we build",
    summary:
      "Concept studies in banking, healthcare AI, smart city operations and omnichannel commerce, from Calcify International in Colombo, Sri Lanka.",
  });
}
