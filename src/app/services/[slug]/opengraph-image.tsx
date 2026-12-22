import { ImageResponse } from "next/og";
import { services } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Calcify International — Software Engineering Services";

export function generateStaticParams() {
  return services.map(({ path }) => ({ slug: path.slice("/services/".length) }));
}

const INK = "#F2F1EC";
const ACCENT = "#D4FF3F";
const MUTED = "#9A9AA2";

/** Per-service social share card generated at build time. */
export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.path === `/services/${slug}`);
  const heading = service?.title ?? "Software Engineering Services";
  const summary =
    service?.summary ??
    "Calcify International engineers custom software, ERP, AI and cloud systems in Colombo, Sri Lanka and worldwide.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08080A",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
            <div style={{ display: "flex", fontSize: 46, fontWeight: 600, letterSpacing: -3, color: INK, lineHeight: 1 }}>
              calcify
            </div>
            <div style={{ display: "flex", width: 11, height: 11, marginBottom: 7, background: ACCENT }} />
          </div>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 2, color: ACCENT }}>
            COLOMBO · WORLDWIDE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 74,
              lineHeight: 0.96,
              color: INK,
              letterSpacing: -3.5,
              maxWidth: 980,
            }}
          >
            {heading}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              lineHeight: 1.4,
              color: MUTED,
              maxWidth: 960,
            }}
          >
            {summary.slice(0, 150)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid #222227",
            paddingTop: 22,
            fontSize: 20,
            letterSpacing: 1.5,
            color: MUTED,
          }}
        >
          {(service?.stack ?? ["Next.js", "AI", "Cloud", "ERP"]).join(" · ")}
        </div>
      </div>
    ),
    size,
  );
}
