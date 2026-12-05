import { Text, View } from "@react-pdf/renderer";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { calculateCategoryTotals, parseNonNegativeDecimal, type EstimateCategory, type EstimateDraft } from "@/lib/estimate-draft";
import { pdfStyles } from "./estimate-pdf-styles";
import { EstimatePdfTask } from "./estimate-pdf-task";
import { EstimatePdfTotals } from "./estimate-pdf-totals";

export function EstimatePdfCategory({ category, draft, locale, labels }: {
  category: EstimateCategory;
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
}) {
  const totals = calculateCategoryTotals(category, draft.hourlyRate);
  const rate = parseNonNegativeDecimal(category.hourlyRate.trim() || draft.hourlyRate);
  if (!totals || rate === null) return null;

  return (
    <View style={pdfStyles.section}>
      <View wrap={false}>
        <View style={pdfStyles.sectionHeader}>
          <Text style={pdfStyles.sectionTitle}>{category.name.trim()}</Text>
        </View>
        {category.tasks[0] && <EstimatePdfTask task={category.tasks[0]} rate={rate} draft={draft} locale={locale} labels={labels} />}
      </View>
      {category.tasks.slice(1).map((task) => (
        <EstimatePdfTask key={task.id} task={task} rate={rate} draft={draft} locale={locale} labels={labels} />
      ))}
      <View style={pdfStyles.subtotal} wrap={false}>
        <EstimatePdfTotals totals={totals} draft={draft} locale={locale} labels={labels} label={labels.categorySubtotal} />
      </View>
    </View>
  );
}
