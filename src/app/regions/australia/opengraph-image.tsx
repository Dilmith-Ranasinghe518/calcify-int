import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "Software Development for Australian Teams — Calcify International";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderCalcifyOgCard({
    eyebrow: "AUSTRALIA DELIVERY · UTC+5:30 ↔ AEST/AWST",
    heading: "Senior software engineering for Australian teams",
    summary:
      "Custom ERP, web, mobile, AI and AWS Sydney cloud systems built by zero-handoff engineers with daily overlap and Privacy Act alignment.",
  });
}
