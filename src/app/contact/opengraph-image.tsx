import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "Start a Project — Calcify International";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderCalcifyOgCard({
    eyebrow: "CONTACT · SCOPE & QUOTE",
    heading: "Discuss your custom software project",
    summary:
      "Share your goals for ERP, AI, web, mobile or cloud. Receive a practical plan, timeline, team structure and quote in writing.",
  });
}
