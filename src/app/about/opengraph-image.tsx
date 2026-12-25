import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "About Calcify International — Colombo Software Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderCalcifyOgCard({
    eyebrow: "ABOUT · ZERO-HANDOFF TEAM",
    heading: "Senior engineers from first workshop to launch",
    summary:
      "Strategy, design and production software engineering in Colombo, Sri Lanka for founding clients locally and worldwide.",
  });
}
