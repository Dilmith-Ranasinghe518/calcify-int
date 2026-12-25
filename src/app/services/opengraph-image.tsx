import { OG_CONTENT_TYPE, OG_SIZE, renderCalcifyOgCard } from "@/lib/og";

export const alt = "Software Development Services — Calcify International";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderCalcifyOgCard({
    eyebrow: "SERVICES · COLOMBO & WORLDWIDE",
    heading: "Nine engineering disciplines under one roof",
    summary:
      "Custom ERP, web apps, AI workflows, mobile apps, cloud architecture, cybersecurity, data analytics, digital transformation and QA.",
  });
}
