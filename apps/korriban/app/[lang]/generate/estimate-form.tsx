"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError } from "@/components/ui/field";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "cn";
import { calculateEstimateTotals } from "@/lib/estimate-draft";
import { useEstimateStore } from "@/lib/estimate-store";
import { EstimateCategoryFields } from "./estimate-category-fields";
import { EstimateCategoryIndicator } from "./estimate-category-indicator";
import { EstimateDetailsFields } from "./estimate-details-fields";
import { EstimatePreview } from "./estimate-preview";
import { EstimateTotalsView } from "./estimate-totals";
import { validateDraft, type Errors } from "./estimate-validation";
import { useEstimateEditor } from "./use-estimate-editor";

type Labels = Dictionary["generator"];

export function EstimateForm({ locale, labels }: { locale: Locale; labels: Labels }) {
  const draft = useEstimateStore((state) => state.draft);
  const ready = useEstimateStore((state) => state.ready);
  const storageError = useEstimateStore((state) => state.storageError);
  const hydrateDraft = useEstimateStore((state) => state.hydrateDraft);
  const [preview, setPreview] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [collapsedCategories, setCollapsedCategories] = useState(() => new Set<string>());
  const [focusTarget, setFocusTarget] = useState<{ id: string }>();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    hydrateDraft();
  }, [hydrateDraft]);

  useEffect(() => {
    if (focusTarget) document.getElementById(focusTarget.id)?.focus();
  }, [focusTarget]);

  const actions = useEstimateEditor(() => setErrors({}));

  function toggleCategory(id: string) {
    setCollapsedCategories((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function addTask(categoryId: string, afterTaskId?: string) {
    const taskId = actions.addTask(categoryId, afterTaskId);
    setFocusTarget({ id: `task-${taskId}-name` });
  }

  function handlePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { errors: nextErrors, invalidCategoryIds } = validateDraft(draft, labels);
    setErrors(nextErrors);
    const [firstId] = Object.keys(nextErrors);
    if (firstId) {
      setCollapsedCategories((current) => {
        const next = new Set(current);
        invalidCategoryIds.forEach((id) => next.delete(id));
        return next;
      });
      setFocusTarget({ id: firstId });
      return;
    }
    setPreview(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!ready) return <p className="text-sm text-muted-foreground" aria-live="polite">…</p>;
  if (preview) return <EstimatePreview draft={draft} locale={locale} labels={labels} onBack={() => setPreview(false)} />;

  const navigationActions = (
    <div className="flex flex-wrap gap-2">
      <Link href={`/${locale}`} className={cn(buttonVariants({ variant: "outline" }))}>{labels.backHome}</Link>
      <Button type="submit">{labels.preview}</Button>
    </div>
  );

  return (
    <>
      <form ref={formRef} onSubmit={handlePreview} noValidate className="flex flex-col gap-6">
        <div className="flex justify-end">{navigationActions}</div>
        <EstimateDetailsFields draft={draft} labels={labels} errors={errors} changeDraft={actions.changeDraft} />

        {draft.categories.map((category, index) => (
          <EstimateCategoryFields key={category.id} category={category} index={index} count={draft.categories.length}
            draft={draft} locale={locale} labels={labels} errors={errors}
            actions={actions} expanded={!collapsedCategories.has(category.id)}
            onToggle={() => toggleCategory(category.id)} onAddTask={addTask} />
        ))}
        {errors.categories && <FieldError id="categories-error">{errors.categories}</FieldError>}
        <Button id="categories" type="button" variant="secondary" aria-describedby={errors.categories ? "categories-error" : undefined}
          onClick={actions.addCategory}>
          <Plus />{labels.addCategory}
        </Button>

        <Card>
          <CardHeader><CardTitle>{labels.summary}</CardTitle></CardHeader>
          <CardContent><EstimateTotalsView totals={calculateEstimateTotals(draft)} draft={draft} locale={locale} labels={labels} /></CardContent>
        </Card>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="text-sm text-muted-foreground" role="status">
            {storageError ? <FieldError>{labels.storageError}</FieldError> : labels.savedLocally}
          </div>
          {navigationActions}
        </div>
      </form>
      <EstimateCategoryIndicator formRef={formRef} draft={draft} locale={locale} labels={labels} />
    </>
  );
}
