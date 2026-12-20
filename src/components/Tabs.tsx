"use client";

import { type KeyboardEvent, type ReactNode, useId } from "react";

type Tab = { label: string; content: ReactNode };

// Tabs following the ARIA pattern: arrow keys, Home and End move between tabs.
// The parent holds the selected tab, so it can switch tabs itself.
// The tabs stay on one row; on narrow screens a long label wraps inside its own tab.
export function Tabs({
  label,
  tabs,
  selected,
  onSelect,
  listClassName = "mb-6",
}: {
  label: string;
  tabs: Tab[];
  selected: number;
  onSelect: (index: number) => void;
  // Places the tab list, which comes before the panels
  listClassName?: string;
}) {
  const id = useId();

  function handleKeyDown(event: KeyboardEvent) {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onSelect(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className={`inline-flex max-w-full gap-1 rounded-3xl border border-line bg-surface p-1 ${listClassName}`}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === selected}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => onSelect(index)}
            className="rounded-3xl px-3 py-2 text-center text-sm font-semibold text-balance text-ink-muted transition-colors hover:text-ink aria-selected:bg-navy aria-selected:text-on-navy sm:px-4"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== selected}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
