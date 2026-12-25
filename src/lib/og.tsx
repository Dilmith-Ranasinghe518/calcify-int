import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const INK = "#F2F1EC";
const ACCENT = "#D4FF3F";
const MUTED = "#9A9AA2";

interface CalcifyOgOptions {
  eyebrow?: string;
  heading: string;
  summary: string;
  footer?: string;
}

/** Shared build-time OG card matching Calcify's wordmark and dark palette. */
export function renderCalcifyOgCard({
  eyebrow = "COLOMBO · WORLDWIDE",
  heading,
  summary,
  footer = "ERP · AI · CLOUD · MOBILE · WEB · SECURITY · DATA · QA",
}: CalcifyOgOptions) {
  const cleanHeading = heading.length > 68 ? `${heading.slice(0, 65)}...` : heading;
  const cleanSummary = summary.length > 155 ? `${summary.slice(0, 152)}...` : summary;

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
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: cleanHeading.length > 36 ? 60 : 72,
              lineHeight: 0.98,
              color: INK,
              letterSpacing: -3,
              maxWidth: 1000,
            }}
          >
            {cleanHeading}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 25,
              lineHeight: 1.4,
              color: MUTED,
              maxWidth: 960,
            }}
          >
            {cleanSummary}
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
          {footer}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
