import { parseNonNegativeDecimal, parseTaskHours, type EstimateDraft } from "@/lib/estimate-draft";
import type { Dictionary } from "@/i18n/types";

export type Errors = Record<string, string>;
type Labels = Dictionary["generator"];

export function validateDraft(draft: EstimateDraft, labels: Labels) {
  const errors: Errors = {};
  const invalidCategoryIds: string[] = [];
  if (!draft.title.trim()) errors.title = labels.titleRequired;
  else if (draft.title.trim().length > 100) errors.title = labels.titleTooLong;
  if (!draft.description.trim()) errors.description = labels.descriptionRequired;
  else if (draft.description.trim().length > 1000) errors.description = labels.descriptionTooLong;
  if (parseNonNegativeDecimal(draft.hourlyRate) === null) errors.hourlyRate = labels.defaultRateInvalid;
  if (!draft.categories.length) errors.categories = labels.atLeastOneCategory;

  for (const category of draft.categories) {
    const categoryErrors: Errors = {};
    if (!category.name.trim()) categoryErrors[`category-${category.id}-name`] = labels.categoryRequired;
    if (category.hourlyRate.trim() && parseNonNegativeDecimal(category.hourlyRate) === null) {
      categoryErrors[`category-${category.id}-rate`] = labels.defaultRateInvalid;
    }
    if (!category.tasks.length) categoryErrors[`category-${category.id}-tasks`] = labels.atLeastOneTask;
    for (const task of category.tasks) {
      if (!task.name.trim()) categoryErrors[`task-${task.id}-name`] = labels.taskRequired;
      const { min, max } = parseTaskHours(task, draft.estimateType);
      if (min === null) categoryErrors[`task-${task.id}-min`] = labels.numberInvalid;
      if (draft.estimateType === "range") {
        if (max === null) categoryErrors[`task-${task.id}-max`] = labels.numberInvalid;
        else if (min !== null && max < min) categoryErrors[`task-${task.id}-max`] = labels.maxBelowMin;
      }
    }
    if (Object.keys(categoryErrors).length) {
      invalidCategoryIds.push(category.id);
      Object.assign(errors, categoryErrors);
    }
  }
  return { errors, invalidCategoryIds };
}

