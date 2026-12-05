import { useEstimateStore } from "@/lib/estimate-store";
import type { EstimateCategory, EstimateDraft, EstimateTask } from "@/lib/estimate-draft";

function newTask(): EstimateTask {
  return { id: crypto.randomUUID(), name: "", description: "", minHours: "", maxHours: "" };
}

function newCategory(): EstimateCategory {
  return { id: crypto.randomUUID(), name: "", hourlyRate: "", tasks: [newTask()] };
}

function move<T>(items: T[], from: number, direction: -1 | 1): T[] {
  const to = from + direction;
  if (to < 0 || to >= items.length) return items;
  const result = [...items];
  [result[from], result[to]] = [result[to], result[from]];
  return result;
}

export function useEstimateEditor(onChange: () => void) {
  const updateDraft = useEstimateStore((state) => state.updateDraft);

  function changeDraft(update: (current: EstimateDraft) => EstimateDraft) {
    updateDraft(update);
    onChange();
  }

  function addTask(categoryId: string, afterTaskId?: string) {
    const task = newTask();
    changeDraft((current) => ({
      ...current,
      categories: current.categories.map((category) => {
        if (category.id !== categoryId) return category;
        const { tasks } = category;
        const position = afterTaskId === undefined ? tasks.length : tasks.findIndex((item) => item.id === afterTaskId) + 1;
        if (afterTaskId !== undefined && position === 0) return category;
        return { ...category, tasks: [...tasks.slice(0, position), task, ...tasks.slice(position)] };
      }),
    }));
    return task.id;
  }

  return {
    changeDraft,
    addTask,
    addCategory: () => changeDraft((current) => ({ ...current, categories: [...current.categories, newCategory()] })),
    updateCategory: (id: string, patch: Partial<EstimateCategory>) => changeDraft((current) => ({
      ...current, categories: current.categories.map((item) => item.id === id ? { ...item, ...patch } : item),
    })),
    removeCategory: (id: string) => changeDraft((current) => ({
      ...current, categories: current.categories.filter((item) => item.id !== id),
    })),
    moveCategory: (index: number, direction: -1 | 1) => changeDraft((current) => ({
      ...current, categories: move(current.categories, index, direction),
    })),
    updateTask: (categoryId: string, taskId: string, patch: Partial<EstimateTask>) => changeDraft((current) => ({
      ...current, categories: current.categories.map((category) => category.id === categoryId
        ? { ...category, tasks: category.tasks.map((task) => task.id === taskId ? { ...task, ...patch } : task) }
        : category),
    })),
    removeTask: (categoryId: string, taskId: string) => changeDraft((current) => ({
      ...current, categories: current.categories.map((item) => item.id === categoryId
        ? { ...item, tasks: item.tasks.filter((task) => task.id !== taskId) } : item),
    })),
    moveTask: (categoryId: string, index: number, direction: -1 | 1) => changeDraft((current) => ({
      ...current, categories: current.categories.map((item) => item.id === categoryId
        ? { ...item, tasks: move(item.tasks, index, direction) } : item),
    })),
  };
}

export type EstimateEditorActions = ReturnType<typeof useEstimateEditor>;
