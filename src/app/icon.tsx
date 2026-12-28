import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#07070A" }}>
        <div style={{ width: 48, height: 34, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF", borderRadius: 8, boxShadow: "-5px 0 0 #25F4EE, 5px 0 0 #FE2C55" }}>
          <div style={{ width: 22, height: 11, borderLeft: "6px solid #07070A", borderBottom: "6px solid #07070A", transform: "rotate(-45deg)" }} />
        </div>
      </div>
    ),
    size,
  );
}
