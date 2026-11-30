import { ImageResponse } from "next/og";
import { brandFont } from "@/lib/og-font";

// Home-screen icon for iPhone/iPad (Apple requires a PNG).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#6D28D9",
          color: "#FFFFFF",
          fontFamily: "Plus Jakarta Sans",
          fontSize: 130,
          fontWeight: 900,
          paddingBottom: 14,
        }}
      >
        d
      </div>
    ),
    { ...size, fonts: await brandFont() },
  );
}
