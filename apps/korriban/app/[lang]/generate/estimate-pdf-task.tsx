import { Text, View } from "@react-pdf/renderer";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { parseTaskHours, type EstimateDraft, type EstimateTask } from "@/lib/estimate-draft";
import { formatEstimateCost, formatEstimateHours } from "./estimate-format";
import { pdfStyles } from "./estimate-pdf-styles";

export function EstimatePdfTask({ task, rate, draft, locale, labels }: {
  task: EstimateTask;
  rate: number;
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
}) {
  const { min, max } = parseTaskHours(task, draft.estimateType);
  if (min === null || max === null) return null;

  return (
    <View style={pdfStyles.task} wrap={false}>
      <View style={pdfStyles.taskText}>
        <Text style={pdfStyles.taskName}>{task.name.trim()}</Text>
        {task.description.trim() && <Text style={pdfStyles.taskDescription}>{task.description.trim()}</Text>}
      </View>
      <View style={pdfStyles.taskNumbers}>
        <Text style={pdfStyles.taskHours}>{formatEstimateHours(min, max, draft, locale, labels)}</Text>
        <Text style={pdfStyles.taskCost}>{formatEstimateCost(min * rate, max * rate, draft, locale)}</Text>
      </View>
    </View>
  );
}
