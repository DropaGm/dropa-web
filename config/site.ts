import { marketConfig } from "@/config/market";

const { country } = marketConfig;

/**
 * Public URL of the site, used for SEO metadata, the sitemap, and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL to the production domain (e.g. https://dropa.gm).
 * On Vercel it falls back to the project's production URL.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Public pages, used by the sitemap. */
export const sitePages = ["/", "/restaurants", "/riders", "/about"] as const;

/** Brand messaging. Country references come from the market config. */
export const siteConfig = {
  name: "Dropa",
  tagline: `Delivering Convenience Across ${country}.`,
  hero: {
    headline: `${country}'s Food, Delivery, and Commerce Platform.`,
    /** The same headline in parts; `highlight` parts render in the food accent colour. */
    headlineParts: [
      { text: `${country}'s ` },
      { text: "Food", highlight: true },
      { text: ", Delivery, and Commerce Platform." },
    ],
    subheadline: `Discover restaurants, order your favorite meals, and get them delivered conveniently. Dropa connects customers, local businesses, and delivery partners through one technology platform built for ${country}.`,
  },
  mission: `To simplify food delivery, logistics, and local commerce in ${country} through technology.`,
  vision: `To become a leading on-demand delivery and commerce platform, starting in ${country} and expanding across Africa.`,
  footer: {
    copyrightYear: 2026,
    note: `Proudly built for ${country}.`,
  },
} as const;

/**
 * Company metrics. Keep every value null until there is a real, verified
 * number to show. Only non-null values are displayed. Never fill these
 * with estimates.
 */
export const companyStats: { label: string; value: string | null }[] = [
  { label: "Partner restaurants", value: null },
  { label: "Delivery riders", value: null },
  { label: "Orders delivered", value: null },
];

export type Promotion = {
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
};

/**
 * Active promotions. Only add real, approved offers — the first one is shown
 * in the homepage promo banner. When the list is empty the banner shows the
 * evergreen `appetiteBanner` message instead, with the same design.
 */
export const promotions: Promotion[] = [];

export const appetiteBanner: Promotion = {
  eyebrow: "Hungry?",
  title: "Your next meal is a few taps away.",
  body: `Order from restaurants across ${country} and get it delivered to your door.`,
  cta: { label: "Get the Dropa app", href: "/#apps" },
};

export const faqs = [
  {
    q: "Where does Dropa deliver?",
    a: `Dropa delivers across all regions of ${country}. Restaurant choice depends on what is near your delivery address — the app shows the restaurants available to you.`,
  },
  {
    q: "Which phones can I use?",
    a: "The Dropa apps are available for Android and iPhone, and are built to run well on affordable phones and slower connections. This website works in any modern browser.",
  },
  {
    q: "How are prices shown?",
    a: `All prices are shown in Gambian Dalasi (${marketConfig.currency}), including the delivery fee, before you confirm your order.`,
  },
  {
    q: "How can my restaurant join Dropa?",
    a: "Fill in the partner form and the Dropa team will call you to set up your menu and the Dropa Restaurant Manager app.",
  },
  {
    q: "How do I become a Dropa rider?",
    a: "Register your interest with the rider form. The Dropa team will contact you about requirements and onboarding for the Dropa Ride app.",
  },
];
