import { create } from "zustand";
import {
  createEmptyDraft,
  estimateDraftKey,
  estimateDraftSchema,
  estimateEditorDraftKey,
  estimateEditorDraftSchema,
  type EstimateDraft,
} from "@/lib/estimate-draft";

type EstimateStore = {
  draft: EstimateDraft;
  ready: boolean;
  storageError: boolean;
  hydrateDraft: () => void;
  updateDraft: (update: (current: EstimateDraft) => EstimateDraft) => void;
};

function saveDraft(draft: EstimateDraft): boolean {
  try {
    localStorage.setItem(estimateEditorDraftKey, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

function readDraft(): EstimateDraft | null {
  try {
    const saved = localStorage.getItem(estimateEditorDraftKey);
    if (saved) {
      const parsed = estimateEditorDraftSchema.safeParse(JSON.parse(saved));
      if (parsed.success) return parsed.data;
    }
  } catch {
    // A malformed or unavailable local draft does not prevent editing.
  }

  try {
    const legacy = sessionStorage.getItem(estimateDraftKey);
    if (legacy) {
      const parsed = estimateDraftSchema.safeParse(JSON.parse(legacy));
      if (parsed.success) return { ...createEmptyDraft(), ...parsed.data };
    }
  } catch {
    // Start with an empty draft if the previous session draft cannot be read.
  }

  return null;
}

export const useEstimateStore = create<EstimateStore>((set, get) => ({
  draft: createEmptyDraft(),
  ready: false,
  storageError: false,
  hydrateDraft: () => {
    if (get().ready) return;
    const draft = readDraft() ?? get().draft;
    set({ draft, ready: true, storageError: !saveDraft(draft) });
  },
  updateDraft: (update) => {
    const draft = update(get().draft);
    set({ draft, storageError: !saveDraft(draft) });
  },
}));
