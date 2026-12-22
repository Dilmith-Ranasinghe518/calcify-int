import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon, drawn in code to match icon.tsx. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 38,
          background: "#08080A",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 136,
            fontWeight: 700,
            lineHeight: 1,
            color: "#F2F1EC",
            letterSpacing: -8,
          }}
        >
          c
        </div>
        <div
          style={{
            display: "flex",
            width: 26,
            height: 26,
            marginLeft: 5,
            marginBottom: 8,
            background: "#D4FF3F",
          }}
        />
      </div>
    ),
    size,
  );
}
