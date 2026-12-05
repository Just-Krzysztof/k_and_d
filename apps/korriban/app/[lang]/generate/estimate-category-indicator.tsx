import { useEffect, useState, type RefObject } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { calculateCategoryTotals, type EstimateDraft } from "@/lib/estimate-draft";
import { formatMoney } from "./estimate-format";

const indicatorTop = 12;

export function EstimateCategoryIndicator({ formRef, draft, locale, labels }: {
  formRef: RefObject<HTMLFormElement | null>;
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
}) {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    let frame: number | undefined;
    let categories: { card: HTMLElement; header: HTMLElement }[] = [];

    function measure() {
      frame = undefined;
      const active = categories.find(({ card, header }) => {
        if (card.dataset.estimateCategoryExpanded !== "true") return false;
        const { top, bottom } = card.getBoundingClientRect();
        return top < 0 && bottom > indicatorTop && header.getBoundingClientRect().bottom <= 0;
      });
      setActiveId(active?.card.dataset.estimateCategory);
    }

    function scheduleMeasure() {
      frame ??= requestAnimationFrame(measure);
    }

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    const observeCategories = () => {
      resizeObserver.disconnect();
      resizeObserver.observe(form);
      categories = Array.from(form.querySelectorAll<HTMLElement>("[data-estimate-category]")).flatMap((card) => {
        const header = card.querySelector<HTMLElement>("[data-estimate-category-header]");
        if (!header) return [];
        resizeObserver.observe(card);
        resizeObserver.observe(header);
        return [{ card, header }];
      });
      scheduleMeasure();
    };

    const mutationObserver = new MutationObserver(observeCategories);
    mutationObserver.observe(form, { childList: true });
    observeCategories();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);

    return () => {
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [formRef]);

  const index = draft.categories.findIndex(({ id }) => id === activeId);
  const category = draft.categories[index];
  if (!category) return null;

  const title = category.name.trim() || `${labels.category} ${index + 1}`;
  const totals = category.tasks.length ? calculateCategoryTotals(category, draft.hourlyRate) : null;

  function goToCategory() {
    const heading = document.getElementById(`category-${category.id}-toggle`);
    if (!heading) return;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div data-estimate-category-indicator className="pointer-events-none fixed inset-x-4 z-40 flex justify-center"
      style={{ top: indicatorTop }}>
      <button type="button" onClick={goToCategory}
        className="pointer-events-auto flex min-w-0 max-w-xl cursor-pointer flex-wrap items-center justify-between gap-x-5 gap-y-1 rounded-2xl border border-border bg-card px-4 py-2 text-left text-sm text-card-foreground shadow-md hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
        <span className="sr-only">{labels.goToCategory}{" "}</span>
        <span className="min-w-0 flex-auto font-medium wrap-anywhere">{title}</span>
        {totals && (
          <span className="ml-auto max-w-full text-right text-muted-foreground wrap-anywhere tabular-nums">
            {formatMoney(totals.minCost, draft, locale)} – {formatMoney(totals.maxCost, draft, locale)}
          </span>
        )}
      </button>
    </div>
  );
}
