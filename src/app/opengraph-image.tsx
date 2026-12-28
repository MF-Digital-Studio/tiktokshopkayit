import { ImageResponse } from "next/og";

export const alt = "TikTok Shop Kayıt";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#07070A", color: "#FFFFFF", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 34, color: "#25F4EE" }}>tiktokshopkayit.com</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 900, lineHeight: 1.05 }}>
          <div>TikTok Shop’ta</div>
          <div style={{ color: "#FE2C55" }}>yerini ayırt.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>Marka ve creator başvurusu · Bağımsız ajans sitesi</div>
      </div>
    ),
    size,
  );
}
