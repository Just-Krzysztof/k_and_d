import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { EstimateDraft, EstimateTotals } from "@/lib/estimate-draft";
import { formatEstimateCost, formatEstimateHours } from "./estimate-format";

type EstimateTotalsProps = {
  totals: EstimateTotals | null;
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
};

export function EstimateSummary(props: EstimateTotalsProps) {
  return (
    <Card>
      <CardHeader><CardTitle>{props.labels.summary}</CardTitle></CardHeader>
      <CardContent><EstimateTotalsView {...props} /></CardContent>
    </Card>
  );
}

export function EstimateTotalsView({ totals, draft, locale, labels }: EstimateTotalsProps) {
  if (!totals) return <p className="text-sm text-muted-foreground">{labels.waitingForNumbers}</p>;
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <p className="text-sm text-muted-foreground">
        {formatEstimateHours(totals.minHours, totals.maxHours, draft, locale, labels)}
      </p>
      <p className="font-semibold sm:text-right">
        {formatEstimateCost(totals.minCost, totals.maxCost, draft, locale)}
      </p>
    </div>
  );
}

