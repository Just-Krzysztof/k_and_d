import { z } from "zod";

export const estimateDraftKey = "korriban:estimate-draft";

export const estimateDraftSchema = z.object({
  title: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(1000),
});

export const estimateEditorDraftKey = "korriban:estimate-editor:v1";

const taskSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  minHours: z.string(),
  maxHours: z.string(),
});

const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  hourlyRate: z.string(),
  tasks: z.array(taskSchema),
});

export const estimateEditorDraftSchema = z.object({
  version: z.literal(1),
  title: z.string(),
  description: z.string(),
  estimateType: z.enum(["range", "fixed"]).default("range"),
  currency: z.enum(["PLN", "EUR"]),
  hourlyRate: z.string(),
  categories: z.array(categorySchema),
});

export type EstimateDraft = z.infer<typeof estimateEditorDraftSchema>;
export type EstimateType = EstimateDraft["estimateType"];
export type EstimateCategory = EstimateDraft["categories"][number];
export type EstimateTask = EstimateCategory["tasks"][number];

export function createEmptyDraft(): EstimateDraft {
  return {
    version: 1,
    title: "",
    description: "",
    estimateType: "range",
    currency: "PLN",
    hourlyRate: "",
    categories: [{
      id: "initial-category",
      name: "",
      hourlyRate: "",
      tasks: [{ id: "initial-task", name: "", description: "", minHours: "", maxHours: "" }],
    }],
  };
}

export function changeEstimateType(draft: EstimateDraft, estimateType: EstimateType): EstimateDraft {
  if (draft.estimateType === estimateType) return draft;

  return {
    ...draft,
    estimateType,
    categories: draft.categories.map((category) => ({
      ...category,
      tasks: category.tasks.map((task) => ({ ...task, maxHours: "" })),
    })),
  };
}

export function parseNonNegativeDecimal(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) return null;
  const number = Number(normalized);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function parseTaskHours(task: EstimateTask, estimateType: EstimateType) {
  const min = parseNonNegativeDecimal(task.minHours);
  const max = estimateType === "fixed" ? min : parseNonNegativeDecimal(task.maxHours);
  return { min, max };
}

export type EstimateTotals = { minHours: number; maxHours: number; minCost: number; maxCost: number };

export function calculateCategoryTotals(
  category: EstimateCategory,
  { hourlyRate, estimateType }: Pick<EstimateDraft, "hourlyRate" | "estimateType">,
): EstimateTotals | null {
  const rate = parseNonNegativeDecimal(category.hourlyRate.trim() || hourlyRate);
  if (rate === null) return null;

  let minHours = 0;
  let maxHours = 0;
  for (const task of category.tasks) {
    const { min, max } = parseTaskHours(task, estimateType);
    if (min === null || max === null || max < min) return null;
    minHours += min;
    maxHours += max;
  }

  return { minHours, maxHours, minCost: minHours * rate, maxCost: maxHours * rate };
}

export function calculateEstimateTotals(draft: EstimateDraft): EstimateTotals | null {
  const total: EstimateTotals = { minHours: 0, maxHours: 0, minCost: 0, maxCost: 0 };
  for (const category of draft.categories) {
    const subtotal = calculateCategoryTotals(category, draft);
    if (!subtotal) return null;
    total.minHours += subtotal.minHours;
    total.maxHours += subtotal.maxHours;
    total.minCost += subtotal.minCost;
    total.maxCost += subtotal.maxCost;
  }
  return total;
}
