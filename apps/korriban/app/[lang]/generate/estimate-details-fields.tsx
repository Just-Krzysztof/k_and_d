import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Dictionary } from "@/i18n/types";
import { changeEstimateType, type EstimateDraft, type EstimateType } from "@/lib/estimate-draft";
import type { Errors } from "./estimate-validation";

type Labels = Dictionary["generator"];

export function EstimateDetailsFields({ draft, labels, errors, changeDraft }: {
  draft: EstimateDraft;
  labels: Labels;
  errors: Errors;
  changeDraft: (update: (current: EstimateDraft) => EstimateDraft) => void;
}) {
  const estimateTypes = { range: labels.rangeEstimate, fixed: labels.fixedEstimate };

  return (
      <Card>
        <CardHeader>
          <CardTitle>{labels.title}</CardTitle>
          <p className="text-sm text-muted-foreground">{labels.intro}</p>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.title)} className="sm:col-span-2">
            <FieldLabel htmlFor="title">{labels.applicationTitle}</FieldLabel>
            <Input id="title" value={draft.title} maxLength={100} required aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "title-error" : undefined}
              onChange={(event) => changeDraft((current) => ({ ...current, title: event.target.value }))} />
            {errors.title && <FieldError id="title-error">{errors.title}</FieldError>}
          </Field>
          <Field data-invalid={Boolean(errors.description)} className="sm:col-span-2">
            <FieldLabel htmlFor="description">{labels.applicationDescription}</FieldLabel>
            <Textarea id="description" value={draft.description} maxLength={1000} rows={4} required aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? "description-error" : undefined}
              onChange={(event) => changeDraft((current) => ({ ...current, description: event.target.value }))} />
            {errors.description && <FieldError id="description-error">{errors.description}</FieldError>}
          </Field>
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="estimateType">{labels.estimateType}</FieldLabel>
            <Select<EstimateType> value={draft.estimateType} items={estimateTypes} onValueChange={(value) => {
              if (value !== null) changeDraft((current) => changeEstimateType(current, value));
            }}>
              <SelectTrigger id="estimateType" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="range">{estimateTypes.range}</SelectItem>
                <SelectItem value="fixed">{estimateTypes.fixed}</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="currency">{labels.currency}</FieldLabel>
            <Select value={draft.currency} onValueChange={(value) => {
              if (value === "PLN" || value === "EUR") changeDraft((current) => ({ ...current, currency: value }));
            }}>
              <SelectTrigger id="currency" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="PLN">PLN</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field data-invalid={Boolean(errors.hourlyRate)}>
            <FieldLabel htmlFor="hourlyRate">{labels.defaultRate} ({draft.currency})</FieldLabel>
            <Input id="hourlyRate" value={draft.hourlyRate} inputMode="decimal" required aria-invalid={Boolean(errors.hourlyRate)}
              aria-describedby={errors.hourlyRate ? "hourlyRate-error" : undefined}
              onChange={(event) => changeDraft((current) => ({ ...current, hourlyRate: event.target.value }))} />
            {errors.hourlyRate && <FieldError id="hourlyRate-error">{errors.hourlyRate}</FieldError>}
          </Field>
        </CardContent>
      </Card>
  );
}
