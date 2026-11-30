import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { marketConfig } from "@/config/market";
import { siteConfig, siteUrl } from "@/config/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.hero.subheadline,
  openGraph: {
    title: siteConfig.hero.headline,
    description: siteConfig.hero.subheadline,
    siteName: siteConfig.name,
    locale: marketConfig.locale.replace("-", "_"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.hero.headline,
    description: siteConfig.hero.subheadline,
  },
};

export const viewport: Viewport = {
  themeColor: "#6d28d9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={marketConfig.defaultLanguage} className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
