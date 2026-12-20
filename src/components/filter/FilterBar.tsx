"use client";

import { type ReactNode, useId } from "react";
import type { Filter } from "./useFilter";

type FilterBarProps = {
  filter: Filter;
  // Section heading, shown on the left of the search box
  heading: ReactNode;
  // Chip labels; leave empty for search only
  tags?: readonly string[];
  // What the entries are called, singular and plural, as in ["project", "projects"]
  noun: [string, string];
  total: number;
};

// Search box, filter chips and a result count that screen readers announce
export function FilterBar({
  filter,
  heading,
  tags = [],
  noun,
  total,
}: FilterBarProps) {
  const id = useId();
  const count = filter.matches.size;
  const active = filter.query.trim() !== "" || filter.selected !== null;

  return (
    // Wide screens: heading and search box on the first row, chips and count on the second.
    // Narrow screens stack them: heading, chips, search box, count.
    <div className="mb-6 grid gap-x-6 gap-y-3 sm:grid-cols-[1fr_auto]">
      <div className="sm:col-start-1 sm:row-start-1 sm:self-end">{heading}</div>
      {tags.length > 0 && (
        <ul
          aria-label="Filters"
          className="flex flex-wrap gap-2 sm:col-start-1 sm:row-start-2"
        >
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
      <div className="relative w-full sm:col-start-2 sm:row-start-1 sm:w-72 sm:self-end">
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
      {/* Holds a line of space so the list below does not shift when the count appears */}
      <div className="flex min-h-5 items-center justify-end gap-3 text-sm text-ink-muted sm:col-start-2 sm:row-start-2">
        {/* Empty until a search or chip narrows the list */}
        <p role="status">
          {active &&
            `Showing ${count} of ${total} ${noun[total === 1 ? 0 : 1]}`}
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
