export const locales = ["pl", "en"] as const;
export const defaultLocale = "pl";

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
