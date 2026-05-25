import { ImageResponse } from "next/og";

export const alt = "Moving to Portugal — Tagus Relocation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0F2A44",
          color: "#F8F4ED",
          display: "flex",
          flexDirection: "column",
          padding: "80px 96px",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#C9A961",
              fontFamily: "sans-serif",
            }}
          >
            Tagus Relocation
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "rgba(248,244,237,0.6)",
              fontFamily: "sans-serif",
            }}
          >
            Portugal · English
          </div>
        </div>
        <div
          style={{
            marginTop: "auto",
            fontSize: 80,
            lineHeight: 1.05,
            fontWeight: 500,
            maxWidth: 1000,
          }}
        >
          Make Portugal feel like home — without losing a year figuring it out.
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 26,
            color: "rgba(248,244,237,0.75)",
            fontFamily: "sans-serif",
          }}
        >
          Boutique relocation services led by a Portuguese local.
        </div>
      </div>
    ),
    size
  );
}
