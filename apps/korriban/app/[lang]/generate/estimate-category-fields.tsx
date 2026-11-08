import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { calculateCategoryTotals, type EstimateCategory, type EstimateDraft } from "@/lib/estimate-draft";
import { EstimateTaskFields } from "./estimate-task-fields";
import { EstimateTotalsView } from "./estimate-totals";
import type { Errors } from "./estimate-validation";
import type { EstimateEditorActions } from "./use-estimate-editor";

type Labels = Dictionary["generator"];

export function EstimateCategoryFields({ category, index, count, draft, locale, labels, errors, actions }: {
  category: EstimateCategory; index: number; count: number; draft: EstimateDraft; locale: Locale; labels: Labels; errors: Errors;
  actions: EstimateEditorActions;
}) {
  const nameId = `category-${category.id}-name`;
  const rateId = `category-${category.id}-rate`;
  const totals = calculateCategoryTotals(category, draft.hourlyRate);

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
        <CardTitle>{labels.category} {index + 1}</CardTitle>
        <div className="flex gap-1">
          <Button type="button" size="icon-sm" variant="ghost" disabled={index === 0}
            aria-label={`${labels.moveUp}: ${labels.category} ${index + 1}`} onClick={() => actions.moveCategory(index, -1)}><ArrowUp /></Button>
          <Button type="button" size="icon-sm" variant="ghost" disabled={index === count - 1}
            aria-label={`${labels.moveDown}: ${labels.category} ${index + 1}`} onClick={() => actions.moveCategory(index, 1)}><ArrowDown /></Button>
          <Button type="button" size="icon-sm" variant="destructive"
            aria-label={`${labels.removeCategory}: ${index + 1}`} onClick={() => actions.removeCategory(category.id)}><Trash2 /></Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors[nameId])}>
            <FieldLabel htmlFor={nameId}>{labels.categoryName}</FieldLabel>
            <Input id={nameId} value={category.name} maxLength={100} required aria-invalid={Boolean(errors[nameId])}
              aria-describedby={errors[nameId] ? `${nameId}-error` : undefined}
              onChange={(event) => actions.updateCategory(category.id, { name: event.target.value })} />
            {errors[nameId] && <FieldError id={`${nameId}-error`}>{errors[nameId]}</FieldError>}
          </Field>
          <Field data-invalid={Boolean(errors[rateId])}>
            <FieldLabel htmlFor={rateId}>{labels.categoryRate}</FieldLabel>
            <Input id={rateId} value={category.hourlyRate} inputMode="decimal" placeholder={draft.hourlyRate || "0"}
              aria-invalid={Boolean(errors[rateId])} aria-describedby={errors[rateId] ? `${rateId}-error` : `${rateId}-hint`}
              onChange={(event) => actions.updateCategory(category.id, { hourlyRate: event.target.value })} />
            <p id={`${rateId}-hint`} className="text-xs text-muted-foreground">{labels.categoryRateHint}</p>
            {errors[rateId] && <FieldError id={`${rateId}-error`}>{errors[rateId]}</FieldError>}
          </Field>
        </div>
        <div className="flex flex-col gap-3">
          {category.tasks.map((task, taskIndex) => (
            <EstimateTaskFields key={task.id} task={task} index={taskIndex} count={category.tasks.length} categoryId={category.id}
              draft={draft} locale={locale} labels={labels} errors={errors}
              actions={actions} />
          ))}
          {errors[`category-${category.id}-tasks`] && <FieldError>{errors[`category-${category.id}-tasks`]}</FieldError>}
          <Button type="button" variant="secondary" onClick={() => actions.addTask(category.id)}><Plus />{labels.addTask}</Button>
        </div>
        <div className="border-t border-border pt-4">
          <p className="mb-2 text-sm font-medium">{labels.categorySubtotal}</p>
          <EstimateTotalsView totals={totals} draft={draft} locale={locale} labels={labels} />
        </div>
      </CardContent>
    </Card>
  );
}

