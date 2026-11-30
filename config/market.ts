/**
 * Market configuration — the single source of truth for everything
 * country-specific. Components must read from here instead of hardcoding
 * the country, currency, phone format, or service areas.
 *
 * To launch in another market later, change the values in this file.
 */

export const marketConfig = {
  country: "The Gambia",
  countryCode: "GM",
  currency: "GMD",
  currencySymbol: "D",
  locale: "en-GM",
  timezone: "Africa/Banjul",
  defaultLanguage: "en",
  phone: {
    /** International dialling code, without the plus sign. */
    dialCode: "220",
    /** Number of digits in a local subscriber number. */
    localLength: 7,
    /** Example shown as an input placeholder. */
    placeholder: "+220 XXX XXXX",
  },
} as const;

export type ServiceAreaStatus = "live" | "launching" | "planned";

export type ServiceArea = {
  name: string;
  status: ServiceAreaStatus;
};

/** Delivery regions, used by the sign-up form's region picker. */
export const serviceAreas: ServiceArea[] = [
  { name: "Banjul", status: "live" },
  { name: "Kanifing Municipality", status: "live" },
  { name: "West Coast Region", status: "live" },
  { name: "North Bank Region", status: "live" },
  { name: "Lower River Region", status: "live" },
  { name: "Central River Region", status: "live" },
  { name: "Upper River Region", status: "live" },
];

/**
 * Customer support contact details. Leave a value as null until the real
 * detail exists; the UI hides anything that is null.
 */
export const contactConfig = {
  /** Local subscriber number, digits only, e.g. "3001234". */
  supportPhone: null as string | null,
  /** WhatsApp number, digits only, local format. */
  whatsapp: null as string | null,
  email: null as string | null,
  /** Physical address or area. */
  address: null as string | null,
  supportHours: null as string | null,
};
