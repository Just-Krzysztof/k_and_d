import { parseNonNegativeDecimal, type EstimateDraft } from "@/lib/estimate-draft";
import type { Dictionary } from "@/i18n/types";

export type Errors = Record<string, string>;
type Labels = Dictionary["generator"];

export function validateDraft(draft: EstimateDraft, labels: Labels): Errors {
  const errors: Errors = {};
  if (!draft.title.trim()) errors.title = labels.titleRequired;
  else if (draft.title.trim().length > 100) errors.title = labels.titleTooLong;
  if (!draft.description.trim()) errors.description = labels.descriptionRequired;
  else if (draft.description.trim().length > 1000) errors.description = labels.descriptionTooLong;
  if (parseNonNegativeDecimal(draft.hourlyRate) === null) errors.hourlyRate = labels.defaultRateInvalid;
  if (!draft.categories.length) errors.categories = labels.atLeastOneCategory;

  for (const category of draft.categories) {
    if (!category.name.trim()) errors[`category-${category.id}-name`] = labels.categoryRequired;
    if (category.hourlyRate.trim() && parseNonNegativeDecimal(category.hourlyRate) === null) {
      errors[`category-${category.id}-rate`] = labels.defaultRateInvalid;
    }
    if (!category.tasks.length) errors[`category-${category.id}-tasks`] = labels.atLeastOneTask;
    for (const task of category.tasks) {
      if (!task.name.trim()) errors[`task-${task.id}-name`] = labels.taskRequired;
      const min = parseNonNegativeDecimal(task.minHours);
      const max = parseNonNegativeDecimal(task.maxHours);
      if (min === null) errors[`task-${task.id}-min`] = labels.numberInvalid;
      if (max === null) errors[`task-${task.id}-max`] = labels.numberInvalid;
      else if (min !== null && max < min) errors[`task-${task.id}-max`] = labels.maxBelowMin;
    }
  }
  return errors;
}

