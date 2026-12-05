import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { EstimateDraft, EstimateTotals } from "@/lib/estimate-draft";
import { formatHours, formatMoney } from "./estimate-format";

type Labels = Dictionary["generator"];

export function EstimateTotalsView({ totals, draft, locale, labels }: {
  totals: EstimateTotals | null; draft: EstimateDraft; locale: Locale; labels: Labels;
}) {
  if (!totals) return <p className="text-sm text-muted-foreground">{labels.waitingForNumbers}</p>;
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <p className="text-sm text-muted-foreground">
        {formatHours(totals.minHours, locale)}–{formatHours(totals.maxHours, locale)} {labels.hours}
      </p>
      <p className="font-semibold sm:text-right">
        {formatMoney(totals.minCost, draft, locale)} – {formatMoney(totals.maxCost, draft, locale)}
      </p>
    </div>
  );
}

