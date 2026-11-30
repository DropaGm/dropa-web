import type { AppId } from "@/config/apps";
import { marketConfig } from "@/config/market";

const { country } = marketConfig;

export type PartnerRole = "restaurant" | "rider";

export type PartnerPageContent = {
  role: PartnerRole;
  app: AppId;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  cta: string;
  benefits: { icon: "reach" | "wallet" | "dashboard" | "support" | "schedule" | "map"; title: string; body: string }[];
  steps: { title: string; body: string }[];
  requirements: string[];
  formTitle: string;
};

export const partnerPages: Record<PartnerRole, PartnerPageContent> = {
  restaurant: {
    role: "restaurant",
    app: "restaurantManager",
    metaTitle: "Partner your restaurant with Dropa",
    metaDescription: `Reach more customers across ${country}. List your restaurant on Dropa and manage delivery orders from one app.`,
    eyebrow: "For restaurants",
    title: "Bring your kitchen to customers across the country.",
    intro: `Dropa puts your menu in front of hungry customers across ${country}, handles delivery with our rider network, and gives you one app to run it all.`,
    cta: "Partner your restaurant",
    benefits: [
      { icon: "reach", title: "Reach new customers", body: "Get discovered by people ordering near you, without opening a new branch." },
      { icon: "map", title: "Delivery handled", body: "Dropa riders pick up and deliver your orders, so you can focus on cooking." },
      { icon: "dashboard", title: "One simple app", body: "Accept orders, update your menu and availability, and follow daily sales in Dropa Restaurant Manager." },
      { icon: "wallet", title: "Grow your sales", body: "Follow orders and daily sales in the app and see what your customers love most." },
    ],
    steps: [
      { title: "Register", body: "Fill in the form below with your restaurant details." },
      { title: "Set up your menu", body: "The Dropa team calls you to add your menu, prices, and opening hours." },
      { title: "Start receiving orders", body: "Go live and manage incoming orders from the Restaurant Manager app." },
    ],
    requirements: [
      "A registered food business",
      "A smartphone or tablet (Android or iPhone)",
      "A menu with prices in Dalasi",
      "Ability to prepare orders for pickup",
    ],
    formTitle: "Partner your restaurant",
  },
  rider: {
    role: "rider",
    app: "rider",
    metaTitle: "Become a Dropa delivery rider",
    metaDescription: `Earn on your own schedule delivering food across ${country} with the Dropa Ride app.`,
    eyebrow: "For delivery riders",
    title: "Ride with Dropa. Earn on your own schedule.",
    intro: "Deliver orders in your area when it suits you. The Dropa Ride app shows nearby requests, guides you to pickup and drop-off, and keeps track of your earnings.",
    cta: "Become a rider",
    benefits: [
      { icon: "schedule", title: "Flexible hours", body: "Go online when you want to work and offline when you don't." },
      { icon: "map", title: "Deliveries near you", body: "Receive requests close to where you are, with pickup and drop-off guidance." },
      { icon: "wallet", title: "Clear earnings", body: "See what each delivery pays before you accept, and follow your totals in the app." },
      { icon: "support", title: "Local support", body: "A Dropa team in the country to help you onboard and on the road." },
    ],
    steps: [
      { title: "Register", body: "Leave your details in the form below." },
      { title: "Get onboarded", body: "The Dropa team contacts you to check requirements and set up your account." },
      { title: "Start delivering", body: "Go online in the Dropa Ride app and accept your first request." },
    ],
    requirements: [
      "A motorbike or bicycle in good condition",
      "A smartphone (Android or iPhone)",
      "Valid identification",
      "Good knowledge of your local area",
    ],
    formTitle: "Become a Dropa rider",
  },
};
