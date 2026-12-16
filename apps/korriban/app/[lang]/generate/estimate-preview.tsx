"use client";

import dynamic from "next/dynamic";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { calculateCategoryTotals, calculateEstimateTotals, parseNonNegativeDecimal, parseTaskHours, type EstimateDraft } from "@/lib/estimate-draft";
import { formatEstimateCost, formatEstimateHours } from "./estimate-format";
import { EstimateSummary, EstimateTotalsView } from "./estimate-totals";

type Labels = Dictionary["generator"];

const EstimatePdfDownload = dynamic(
  () => import("./estimate-pdf-download").then((module) => module.EstimatePdfDownload),
  { ssr: false, loading: () => null },
);

export function EstimatePreview({ draft, locale, labels, onBack }: {
  draft: EstimateDraft; locale: Locale; labels: Labels; onBack: () => void;
}) {
  const total = calculateEstimateTotals(draft);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{labels.previewTitle}</p>
          <h1 className="text-3xl font-semibold tracking-tight">{draft.title.trim()}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={onBack}>{labels.backToEditor}</Button>
          <EstimatePdfDownload draft={draft} locale={locale} labels={labels} />
        </div>
      </div>
      <p className="whitespace-pre-wrap text-muted-foreground">{draft.description.trim() || labels.noDescription}</p>
      <EstimateSummary totals={total} draft={draft} locale={locale} labels={labels} />
      {draft.categories.map((category) => {
        const categoryTotal = calculateCategoryTotals(category, draft);
        const rate = parseNonNegativeDecimal(category.hourlyRate.trim() || draft.hourlyRate) ?? 0;
        return (
          <Card key={category.id}>
            <CardHeader><CardTitle>{category.name.trim()}</CardTitle></CardHeader>
            <CardContent className="flex flex-col gap-4">
              {category.tasks.map((task, index) => {
                const { min, max } = parseTaskHours(task, draft.estimateType);
                const from = min ?? 0;
                const to = max ?? 0;
                return (
                  <div key={task.id} className={cn("grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]", index < category.tasks.length - 1 && "border-b border-border pb-4")}>
                    <div>
                      <p className="font-medium">{task.name.trim()}</p>
                      {task.description.trim() && <p className="whitespace-pre-wrap text-sm text-muted-foreground">{task.description.trim()}</p>}
                    </div>
                    <div className="text-sm sm:text-right">
                      <p>{formatEstimateHours(from, to, draft, locale, labels)}</p>
                      <p className="font-medium">{formatEstimateCost(from * rate, to * rate, draft, locale)}</p>
                    </div>
                  </div>
                );
              })}
              <div className="border-t border-border pt-4">
                <p className="mb-2 font-medium">{labels.categorySubtotal}</p>
                <EstimateTotalsView totals={categoryTotal} draft={draft} locale={locale} labels={labels} />
              </div>
            </CardContent>
          </Card>
        );
      })}
      <EstimateSummary totals={total} draft={draft} locale={locale} labels={labels} />
    </div>
  );
}

