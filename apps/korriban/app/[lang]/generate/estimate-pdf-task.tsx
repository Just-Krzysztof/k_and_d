import { Text, View } from "@react-pdf/renderer";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { parseNonNegativeDecimal, type EstimateDraft, type EstimateTask } from "@/lib/estimate-draft";
import { formatHours, formatMoney } from "./estimate-format";
import { pdfStyles } from "./estimate-pdf-styles";

export function EstimatePdfTask({ task, rate, draft, locale, labels }: {
  task: EstimateTask;
  rate: number;
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
}) {
  const min = parseNonNegativeDecimal(task.minHours);
  const max = parseNonNegativeDecimal(task.maxHours);
  if (min === null || max === null) return null;

  return (
    <View style={pdfStyles.task} wrap={false}>
      <View style={pdfStyles.taskText}>
        <Text style={pdfStyles.taskName}>{task.name.trim()}</Text>
        {task.description.trim() && <Text style={pdfStyles.taskDescription}>{task.description.trim()}</Text>}
      </View>
      <View style={pdfStyles.taskNumbers}>
        <Text style={pdfStyles.taskHours}>{formatHours(min, locale)}–{formatHours(max, locale)} {labels.hours}</Text>
        <Text style={pdfStyles.taskCost}>{formatMoney(min * rate, draft, locale)} – {formatMoney(max * rate, draft, locale)}</Text>
      </View>
    </View>
  );
}
