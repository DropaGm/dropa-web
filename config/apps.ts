/**
 * Store URLs for each Dropa app and platform.
 *
 * Leave a URL empty until that app is officially published on that store.
 * An empty URL renders a "Coming soon" badge; adding the official URL turns
 * the badge into a live download link. Never put placeholder or guessed URLs here.
 */
export const appStoreLinks = {
  customer: {
    android: "",
    ios: "",
  },
  rider: {
    android: "",
    ios: "",
  },
  restaurantManager: {
    android: "",
    ios: "",
  },
} satisfies Record<string, Record<Platform, string>>;

export type Platform = "android" | "ios";
export type AppId = keyof typeof appStoreLinks;

export type DropaApp = {
  id: AppId;
  name: string;
  audience: string;
  description: string;
  features: string[];
  /** Where links to this app should take people. */
  href: string;
};

export const dropaApps: DropaApp[] = [
  {
    id: "customer",
    href: "/#app-customer",
    name: "Dropa Customer",
    audience: "For customers",
    description: "Discover local restaurants, order your favorite meals, and track your delivery to your door.",
    features: ["Browse restaurants near you", "Prices in Dalasi", "Live order tracking"],
  },
  {
    id: "rider",
    href: "/riders#app",
    name: "Dropa Ride",
    audience: "For delivery riders",
    description: "Receive delivery requests nearby, navigate to pickup and drop-off, and follow your earnings.",
    features: ["Nearby delivery requests", "Turn-by-turn pickup and drop-off", "Earnings summary"],
  },
  {
    id: "restaurantManager",
    href: "/restaurants#app",
    name: "Dropa Restaurant Manager",
    audience: "For restaurants",
    description: "Accept incoming orders, update your menu, and see how your restaurant is performing.",
    features: ["Real-time incoming orders", "Menu and availability control", "Daily sales overview"],
  },
];

export function storeUrl(app: AppId, platform: Platform): string | null {
  return appStoreLinks[app][platform] || null;
}

export function isAppPublished(app: AppId): boolean {
  return Boolean(appStoreLinks[app].android || appStoreLinks[app].ios);
}
