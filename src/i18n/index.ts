import ar from "./ar";
import en from "./en";

export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export type Dictionary = typeof en;

export const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[(locale as Locale) in dictionaries ? (locale as Locale) : "en"];
}

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

export function localizedHref(locale: Locale, href: string): string {
  if (href === "/") return `/${locale}`;
  return `/${locale}${href.startsWith("/") ? href : `/${href}`}`;
}
