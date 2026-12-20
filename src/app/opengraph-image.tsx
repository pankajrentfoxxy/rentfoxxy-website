import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Laptop Rentals & Sales for Businesses`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 15% 10%, rgba(249,97,26,0.45), transparent 45%), radial-gradient(circle at 90% 100%, rgba(255,181,71,0.25), transparent 50%), #080d1f",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg,#ff7c3a,#e14a0b)" }} />
          <div style={{ fontSize: 40, fontWeight: 700, display: "flex" }}>
            Supply<span style={{ color: "#ff7c3a", marginLeft: 12 }}>India</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 950 }}>
            Smart Laptop Rentals & Sales for Business
          </div>
          <div style={{ fontSize: 28, color: "#aab5cc", maxWidth: 900 }}>
            Corporate · Bulk · Short & long-term rental · Business laptop procurement
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#ffcaa9" }}>
          {["Flexible Rental Plans", "Business-Ready Laptops", "Dedicated Support"].map((t) => (
            <div key={t} style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
