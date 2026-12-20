"use client";

import { useId } from "react";
import type { Filter } from "./useFilter";

type FilterBarProps = {
  filter: Filter;
  // Chip labels; leave empty for search only
  tags?: readonly string[];
  // What the entries are called, singular and plural, as in ["project", "projects"]
  noun: [string, string];
  total: number;
};

// Search box, filter chips and a result count that screen readers announce
export function FilterBar({ filter, tags = [], noun, total }: FilterBarProps) {
  const id = useId();
  const count = filter.matches.size;
  const active = filter.query.trim() !== "" || filter.selected !== null;

  return (
    <div className="mb-6 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-72">
          <label htmlFor={`${id}-search`} className="sr-only">
            Search {noun[1]}
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id={`${id}-search`}
            type="search"
            value={filter.query}
            onChange={(event) => filter.setQuery(event.target.value)}
            placeholder={`Search ${noun[1]}`}
            className="w-full rounded-full border border-line bg-paper py-2 pr-4 pl-9 text-sm placeholder:text-ink-muted focus-visible:border-ink"
          />
        </div>
        {tags.length > 0 && (
          <ul aria-label="Filters" className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag}>
                <button
                  type="button"
                  aria-pressed={filter.selected === tag}
                  onClick={() => filter.toggle(tag)}
                  className="rounded-full border border-line px-3 py-1.5 text-sm font-medium transition-colors hover:border-ink aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-on-navy"
                >
                  {tag}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex items-center gap-3 text-sm text-ink-muted">
        <p role="status">
          {active
            ? `Showing ${count} of ${total} ${noun[total === 1 ? 0 : 1]}`
            : `${total} ${noun[total === 1 ? 0 : 1]}`}
        </p>
        {active && (
          <button
            type="button"
            onClick={filter.clear}
            className="font-semibold text-ink underline underline-offset-4"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export function NoMatches({ noun }: { noun: string }) {
  return (
    <p className="rounded-(--radius-card) border border-dashed border-line px-5 py-10 text-center text-ink-muted">
      No {noun} match. Try another word or clear the filters.
    </p>
  );
}
