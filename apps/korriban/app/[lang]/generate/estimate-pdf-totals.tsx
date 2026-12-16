import { Text, View } from "@react-pdf/renderer";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { EstimateDraft, EstimateTotals } from "@/lib/estimate-draft";
import { formatEstimateCost, formatEstimateHours } from "./estimate-format";
import { pdfStyles } from "./estimate-pdf-styles";

export function EstimatePdfTotals({ totals, draft, locale, labels, label }: {
  totals: EstimateTotals;
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
  label: string;
}) {
  return (
    <View>
      <Text style={pdfStyles.totalsLabel}>{label}</Text>
      <View style={pdfStyles.totalsRow}>
        <Text style={pdfStyles.totalsHours}>{formatEstimateHours(totals.minHours, totals.maxHours, draft, locale, labels)}</Text>
        <Text style={pdfStyles.totalsCost}>{formatEstimateCost(totals.minCost, totals.maxCost, draft, locale)}</Text>
      </View>
    </View>
  );
}
