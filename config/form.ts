/**
 * Content for the sign-up / enquiry form. Each role shows its own
 * information panel, extra fields, button label, and success message.
 */
/** Hidden "honeypot" field name: invisible to people, but bots tend to fill it in. */
export const HONEYPOT_FIELD = "website";

export const roleIds = ["restaurant", "rider", "customer"] as const;
export type RoleId = (typeof roleIds)[number];

export const formRoles = {
  restaurant: {
    label: "Partner my restaurant",
    short: "List your menu and receive delivery orders.",
    infoTitle: "Partner your restaurant with Dropa",
    info: "Put your menu in front of customers across the country. Dropa riders handle delivery, and you manage everything from the Dropa Restaurant Manager app.",
    next: [
      "We call you to confirm your details",
      "We set up your menu, prices, and opening hours",
      "You start receiving orders in the app",
    ],
    cuisines: ["Gambian dishes", "Fast food", "Grills & afra", "Breakfast & café", "Seafood", "Drinks & juices", "Other"],
    submit: "Partner my restaurant",
    success: "Thank you! Our restaurant team will call you shortly to get your menu on Dropa.",
  },
  rider: {
    label: "Deliver with Dropa",
    short: "Earn by delivering orders in your area.",
    infoTitle: "Become a Dropa rider",
    info: "Deliver orders near you on your own schedule. The Dropa Ride app shows nearby requests, guides you to pickup and drop-off, and tracks your earnings.",
    next: [
      "We call you to check requirements",
      "You complete a short onboarding",
      "You go online in the Dropa Ride app",
    ],
    vehicles: ["Motorbike", "Bicycle", "Car"],
    submit: "Apply to ride",
    success: "Thank you! Our rider team will call you shortly about onboarding.",
  },
  customer: {
    label: "Customer enquiry",
    short: "Questions about an order or the app.",
    infoTitle: "How can we help?",
    info: "Have a question about ordering, the Dropa app, or delivery to your area? Send us a message and our support team will call you back.",
    next: ["We read your message", "A member of our team calls you back"],
    submit: "Send enquiry",
    success: "Thank you! Our support team will call you back shortly.",
  },
} as const;
