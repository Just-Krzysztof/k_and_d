"use client";

import { useEffect, useState, type FormEvent } from "react";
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

  useEffect(() => {
    hydrateDraft();
  }, [hydrateDraft]);

  const actions = useEstimateEditor(() => setErrors({}));

  function handlePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateDraft(draft, labels);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstId = Object.keys(nextErrors)[0];
      requestAnimationFrame(() => document.getElementById(firstId)?.focus());
      return;
    }
    setPreview(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!ready) return <p className="text-sm text-muted-foreground" aria-live="polite">…</p>;
  if (preview) return <EstimatePreview draft={draft} locale={locale} labels={labels} onBack={() => setPreview(false)} />;

  return (
    <form onSubmit={handlePreview} noValidate className="flex flex-col gap-6">
      <EstimateDetailsFields draft={draft} labels={labels} errors={errors} changeDraft={actions.changeDraft} />

      {draft.categories.map((category, index) => (
        <EstimateCategoryFields key={category.id} category={category} index={index} count={draft.categories.length}
          draft={draft} locale={locale} labels={labels} errors={errors}
          actions={actions} />
      ))}
      {errors.categories && <FieldError id="categories">{errors.categories}</FieldError>}
      <Button type="button" variant="secondary" onClick={actions.addCategory}>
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
        <div className="flex gap-2">
          <Link href={`/${locale}`} className={cn(buttonVariants({ variant: "outline" }))}>{labels.backHome}</Link>
          <Button type="submit">{labels.preview}</Button>
        </div>
      </div>
    </form>
  );
}
