import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background: "#F8F4ED",
        }}
      >
        <svg
          width="112"
          height="16"
          viewBox="0 0 56 8"
          fill="none"
          stroke="#C9A961"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 0 4 Q 14 0, 28 4 T 56 4" />
        </svg>
      </div>
    ),
    size
  );
}
