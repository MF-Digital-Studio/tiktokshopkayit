import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2638C4" }}>
        <div style={{ width: 48, height: 34, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFD45C", borderRadius: 6, transform: "rotate(-8deg)" }}>
          <div style={{ width: 22, height: 11, borderLeft: "6px solid #0E1240", borderBottom: "6px solid #0E1240", transform: "rotate(-45deg)" }} />
        </div>
      </div>
    ),
    size,
  );
}
