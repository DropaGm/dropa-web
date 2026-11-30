import { marketConfig } from "@/config/market";

const wholeFormatter = new Intl.NumberFormat(marketConfig.locale, { maximumFractionDigits: 0 });
const decimalFormatter = new Intl.NumberFormat(marketConfig.locale, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats an amount in the market currency, always as "D1,250" style so the
 * symbol is consistent everywhere (Intl would otherwise vary between
 * "GMD 1,250" and "D1,250" depending on the runtime's locale data).
 */
export function formatCurrency(amount: number): string {
  const formatter = Number.isInteger(amount) ? wholeFormatter : decimalFormatter;
  return `${marketConfig.currencySymbol}${formatter.format(amount)}`;
}

/** Strips formatting and an optional leading country code from a phone number. */
export function toLocalDigits(input: string): string {
  let digits = input.replace(/\D/g, "");
  const { dialCode, localLength } = marketConfig.phone;
  if (digits.startsWith("00" + dialCode)) digits = digits.slice(2 + dialCode.length);
  else if (digits.startsWith(dialCode) && digits.length > localLength)
    digits = digits.slice(dialCode.length);
  return digits;
}

export function isValidLocalPhone(input: string): boolean {
  return toLocalDigits(input).length === marketConfig.phone.localLength;
}

/** Formats a local number as "+220 300 1234". */
export function formatPhone(input: string): string {
  const digits = toLocalDigits(input);
  if (digits.length !== marketConfig.phone.localLength) return input;
  return `+${marketConfig.phone.dialCode} ${digits.slice(0, 3)} ${digits.slice(3)}`;
}

/** Value for a tel: link, e.g. "+2203001234". */
export function phoneHref(input: string): string {
  return `tel:+${marketConfig.phone.dialCode}${toLocalDigits(input)}`;
}
