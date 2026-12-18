import type { Locale } from "@/i18n/routing";

const formatters = new Map<string, Intl.NumberFormat>();

/** Prices are always USD, whatever the interface language. */
export function formatPrice(value: number, locale: Locale | string): string {
  const key = locale === "ru" ? "ru-RU" : "en-US";
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat(key, {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
    formatters.set(key, f);
  }
  return f.format(value);
}
