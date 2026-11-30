import { ImageResponse } from "next/og";
import { brandFont } from "@/lib/og-font";
import { siteConfig } from "@/config/site";

// Social preview shown when a Dropa link is shared (WhatsApp, Facebook, X, …).
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          fontFamily: "Plus Jakarta Sans",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#FFFFFF",
          background: "linear-gradient(135deg, #5423A0 0%, #6D28D9 60%, #6D28D9 100%)",
          position: "relative",
        }}
      >
        {/* Decorative rings */}
        <div style={{ position: "absolute", right: -140, top: -140, width: 520, height: 520, borderRadius: 9999, border: "60px solid rgba(255,255,255,0.06)", display: "flex" }} />
        <div style={{ position: "absolute", right: 40, bottom: -220, width: 460, height: 460, borderRadius: 9999, border: "2px solid rgba(255,255,255,0.15)", display: "flex" }} />

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "#FFFFFF",
              color: "#6D28D9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 52,
              fontWeight: 900,
              paddingBottom: 6,
            }}
          >
            d
          </div>
          <div style={{ fontSize: 48, fontWeight: 800, display: "flex" }}>{siteConfig.name}</div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 900 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, display: "flex" }}>
            {siteConfig.hero.headline}
          </div>
          <div style={{ fontSize: 30, color: "#DFD0F7", display: "flex" }}>{siteConfig.tagline}</div>
        </div>
      </div>
    ),
    { ...size, fonts: await brandFont() },
  );
}
