import type { Locale } from "@/i18n/config";
import type { EstimateDraft } from "@/lib/estimate-draft";

export function formatHours(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", { maximumFractionDigits: 2 }).format(value);
}

export function formatMoney(value: number, draft: EstimateDraft, locale: Locale): string {
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    style: "currency", currency: draft.currency, maximumFractionDigits: 2,
  }).format(value);
}

