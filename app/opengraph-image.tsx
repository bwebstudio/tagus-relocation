import { ImageResponse } from "next/og";

export const alt = "Tagus Relocation — Where will your story continue?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F8F4ED",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 120,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            color: "#0F2A44",
          }}
        >
          <svg
            width={120}
            height={120 / 7}
            viewBox="0 0 56 8"
            fill="none"
            stroke="#C9A961"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ overflow: "visible" }}
          >
            <path d="M 0 4 Q 14 0, 28 4 T 56 4" />
          </svg>
          <div
            style={{
              fontFamily: "serif",
              fontWeight: 400,
              fontSize: 160,
              lineHeight: 0.95,
              marginTop: 20,
            }}
          >
            Tagus
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontWeight: 400,
              fontSize: 32,
              letterSpacing: "0.42em",
              textTransform: "uppercase",
              marginTop: 18,
              color: "#0F2A44",
            }}
          >
            Relocation Co.
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 96,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            fontFamily: "sans-serif",
            fontSize: 22,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(15,42,68,0.55)",
          }}
        >
          Boutique relocation · Spain &amp; Portugal
        </div>
      </div>
    ),
    size
  );
}
