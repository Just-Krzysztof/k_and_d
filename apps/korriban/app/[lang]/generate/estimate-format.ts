import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { EstimateDraft } from "@/lib/estimate-draft";

function formatHours(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", { maximumFractionDigits: 2 }).format(value);
}

function formatMoney(value: number, draft: EstimateDraft, locale: Locale): string {
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    style: "currency", currency: draft.currency, maximumFractionDigits: 2,
  }).format(value);
}

export function formatEstimateHours(
  min: number, max: number, draft: EstimateDraft, locale: Locale, labels: Dictionary["generator"],
): string {
  const from = formatHours(min, locale);
  if (draft.estimateType === "fixed") return `${from} ${min === 1 ? labels.hour : labels.hours}`;
  return `${from}–${formatHours(max, locale)} ${labels.hours}`;
}

export function formatEstimateCost(min: number, max: number, draft: EstimateDraft, locale: Locale): string {
  const from = formatMoney(min, draft, locale);
  return draft.estimateType === "fixed" ? from : `${from} – ${formatMoney(max, draft, locale)}`;
}

