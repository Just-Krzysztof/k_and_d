import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { calculateCategoryTotals, type EstimateCategory, type EstimateDraft } from "@/lib/estimate-draft";
import { formatMoney } from "./estimate-format";
import { EstimateTaskFields } from "./estimate-task-fields";
import { EstimateTotalsView } from "./estimate-totals";
import type { Errors } from "./estimate-validation";
import type { EstimateEditorActions } from "./use-estimate-editor";

type Labels = Dictionary["generator"];

export function EstimateCategoryFields({ category, index, count, draft, locale, labels, errors, actions, expanded, onToggle, onAddTask }: {
  category: EstimateCategory; index: number; count: number; draft: EstimateDraft; locale: Locale; labels: Labels; errors: Errors;
  actions: EstimateEditorActions;
  expanded: boolean;
  onToggle: () => void;
  onAddTask: (categoryId: string, afterTaskId?: string) => void;
}) {
  const nameId = `category-${category.id}-name`;
  const rateId = `category-${category.id}-rate`;
  const tasksId = `category-${category.id}-tasks`;
  const panelId = `category-${category.id}-panel`;
  const subtotalId = `category-${category.id}-subtotal`;
  const title = category.name.trim() || `${labels.category} ${index + 1}`;
  const totals = calculateCategoryTotals(category, draft.hourlyRate);
  const showSubtotal = !expanded && totals !== null && category.tasks.length > 0;

  return (
    <Card data-estimate-category={category.id} data-estimate-category-expanded={expanded}>
      <CardHeader data-estimate-category-header
        className={`flex flex-row items-center justify-between gap-2 ${showSubtotal ? "max-[420px]:flex-wrap" : ""}`}>
        <CardTitle className={`flex min-w-0 flex-1 items-center justify-between gap-2 ${showSubtotal ? "max-[420px]:basis-full" : ""}`}>
          <Button id={`category-${category.id}-toggle`} type="button" variant="ghost" onClick={onToggle} aria-expanded={expanded} aria-controls={panelId}
            aria-describedby={showSubtotal ? subtotalId : undefined}
            className="h-auto min-h-9 min-w-0 flex-1 scroll-mt-4 justify-start rounded-lg px-1 py-1.5 text-left text-base wrap-anywhere whitespace-normal">
            {expanded ? <ChevronDown aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
            {title}
          </Button>
          {showSubtotal && (
            <p id={subtotalId} className="max-w-[70%] shrink-0 text-right text-sm text-muted-foreground wrap-anywhere tabular-nums">
              <span className="sr-only">{labels.categorySubtotal}{" "}</span>
              {formatMoney(totals.minCost, draft, locale)} – {formatMoney(totals.maxCost, draft, locale)}
            </p>
          )}
        </CardTitle>
        <div className="ml-auto flex shrink-0 gap-1">
          <Button type="button" size="icon-sm" variant="ghost" disabled={index === 0}
            aria-label={`${labels.moveUp}: ${labels.category} ${index + 1}`} onClick={() => actions.moveCategory(index, -1)}><ArrowUp /></Button>
          <Button type="button" size="icon-sm" variant="ghost" disabled={index === count - 1}
            aria-label={`${labels.moveDown}: ${labels.category} ${index + 1}`} onClick={() => actions.moveCategory(index, 1)}><ArrowDown /></Button>
          <Button type="button" size="icon-sm" variant="destructive"
            aria-label={`${labels.removeCategory}: ${index + 1}`} onClick={() => actions.removeCategory(category.id)}><Trash2 /></Button>
        </div>
      </CardHeader>
      <CardContent id={panelId} className={expanded ? "flex flex-col gap-5" : "hidden"}>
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
          {category.tasks.length > 0 && (
            <div>
              {category.tasks.map((task, taskIndex) => (
                <div key={task.id} className="group/task">
                  <EstimateTaskFields task={task} index={taskIndex} count={category.tasks.length} categoryId={category.id}
                    draft={draft} locale={locale} labels={labels} errors={errors} actions={actions} />
                  {taskIndex < category.tasks.length - 1 && (
                    <div className="flex flex-col py-3">
                      <Button type="button" variant="secondary"
                        aria-label={`${labels.insertTaskAfter} ${taskIndex + 1}`}
                        className="motion-safe:transition-opacity [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover/task:opacity-100 focus:opacity-100"
                        onClick={() => onAddTask(category.id, task.id)}><Plus aria-hidden="true" />{labels.addTask}</Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {errors[tasksId] && <FieldError id={`${tasksId}-error`}>{errors[tasksId]}</FieldError>}
          <Button id={tasksId} type="button" variant="secondary"
            aria-describedby={errors[tasksId] ? `${tasksId}-error` : undefined}
            onClick={() => onAddTask(category.id)}><Plus aria-hidden="true" />{labels.addTask}</Button>
        </div>
        <div className="border-t border-border pt-4">
          <p className="mb-2 text-sm font-medium">{labels.categorySubtotal}</p>
          <EstimateTotalsView totals={totals} draft={draft} locale={locale} labels={labels} />
        </div>
      </CardContent>
    </Card>
  );
}

