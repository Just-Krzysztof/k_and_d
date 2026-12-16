import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { parseNonNegativeDecimal, parseTaskHours, type EstimateDraft, type EstimateTask } from "@/lib/estimate-draft";
import { formatEstimateCost } from "./estimate-format";
import type { Errors } from "./estimate-validation";
import type { EstimateEditorActions } from "./use-estimate-editor";

type Labels = Dictionary["generator"];

export function EstimateTaskFields({ task, index, count, categoryId, draft, locale, labels, errors, actions }: {
  task: EstimateTask; index: number; count: number; categoryId: string;
  draft: EstimateDraft; locale: Locale; labels: Labels; errors: Errors;
  actions: EstimateEditorActions;
}) {
  const rate = parseNonNegativeDecimal(draft.categories.find((item) => item.id === categoryId)?.hourlyRate.trim() || draft.hourlyRate);
  const { min, max } = parseTaskHours(task, draft.estimateType);
  const showCost = rate !== null && min !== null && max !== null && max >= min;
  const fixedHours = draft.estimateType === "fixed";
  const nameId = `task-${task.id}-name`;
  const minId = `task-${task.id}-min`;
  const maxId = `task-${task.id}-max`;

  return (
    <div className="rounded-2xl border border-border bg-background p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">{labels.task} {index + 1}</p>
        <div className="flex gap-1">
          <Button type="button" size="icon-sm" variant="ghost" disabled={index === 0}
            aria-label={`${labels.moveUp}: ${labels.task} ${index + 1}`} onClick={() => actions.moveTask(categoryId, index, -1)}><ArrowUp /></Button>
          <Button type="button" size="icon-sm" variant="ghost" disabled={index === count - 1}
            aria-label={`${labels.moveDown}: ${labels.task} ${index + 1}`} onClick={() => actions.moveTask(categoryId, index, 1)}><ArrowDown /></Button>
          <Button type="button" size="icon-sm" variant="destructive"
            aria-label={`${labels.removeTask}: ${index + 1}`} onClick={() => actions.removeTask(categoryId, task.id)}><Trash2 /></Button>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field data-invalid={Boolean(errors[nameId])} className="sm:col-span-2">
          <FieldLabel htmlFor={nameId}>{labels.taskName}</FieldLabel>
          <Input id={nameId} value={task.name} maxLength={100} required aria-invalid={Boolean(errors[nameId])}
            aria-describedby={errors[nameId] ? `${nameId}-error` : undefined}
            onChange={(event) => actions.updateTask(categoryId, task.id, { name: event.target.value })} />
          {errors[nameId] && <FieldError id={`${nameId}-error`}>{errors[nameId]}</FieldError>}
        </Field>
        <Field className="sm:col-span-2">
          <FieldLabel htmlFor={`task-${task.id}-description`}>{labels.taskDescription}</FieldLabel>
          <Textarea id={`task-${task.id}-description`} value={task.description} maxLength={500} rows={2}
            onChange={(event) => actions.updateTask(categoryId, task.id, { description: event.target.value })} />
        </Field>
        <Field data-invalid={Boolean(errors[minId])} className={fixedHours ? "sm:col-span-2" : undefined}>
          <FieldLabel htmlFor={minId}>{fixedHours ? labels.fixedHours : labels.minHours}</FieldLabel>
          <Input id={minId} value={task.minHours} inputMode="decimal" required aria-invalid={Boolean(errors[minId])}
            aria-describedby={errors[minId] ? `${minId}-error` : undefined}
            onChange={(event) => actions.updateTask(categoryId, task.id, { minHours: event.target.value })} />
          {errors[minId] && <FieldError id={`${minId}-error`}>{errors[minId]}</FieldError>}
        </Field>
        {!fixedHours && (
          <Field data-invalid={Boolean(errors[maxId])}>
            <FieldLabel htmlFor={maxId}>{labels.maxHours}</FieldLabel>
            <Input id={maxId} value={task.maxHours} inputMode="decimal" required aria-invalid={Boolean(errors[maxId])}
              aria-describedby={errors[maxId] ? `${maxId}-error` : undefined}
              onChange={(event) => actions.updateTask(categoryId, task.id, { maxHours: event.target.value })} />
            {errors[maxId] && <FieldError id={`${maxId}-error`}>{errors[maxId]}</FieldError>}
          </Field>
        )}
      </div>
      {showCost && (
        <p className="mt-4 text-right text-sm text-muted-foreground">
          {formatEstimateCost(min * rate, max * rate, draft, locale)}
        </p>
      )}
    </div>
  );
}

