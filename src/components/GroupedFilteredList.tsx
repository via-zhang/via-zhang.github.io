"use client";

import type { ReactNode } from "react";
import { FilterBar, NoMatches } from "@/components/filter/FilterBar";
import { type Filterable, useFilter } from "@/components/filter/useFilter";

type Group = { id: string; title: string; itemIds: string[] };

type GroupedFilteredListProps = {
  groups: Group[];
  items: Filterable[];
  // Entries rendered on the server, by id
  entries: Record<string, ReactNode>;
  // Section heading shown beside the search box
  heading: ReactNode;
  noun: [string, string];
};

// Entries under collapsible group headings, open to start, with a search box.
// Groups without matches are hidden.
export function GroupedFilteredList({
  groups,
  items,
  entries,
  heading,
  noun,
}: GroupedFilteredListProps) {
  const filter = useFilter(items);
  const shown = groups
    .map((group) => ({
      ...group,
      itemIds: group.itemIds.filter((id) => filter.matches.has(id)),
    }))
    .filter((group) => group.itemIds.length > 0);

  return (
    <>
      <FilterBar
        filter={filter}
        heading={heading}
        noun={noun}
        total={items.length}
      />
      {shown.length === 0 ? (
        <NoMatches noun={noun[1]} />
      ) : (
        <div className="columns-1 gap-6 md:columns-2">
          {shown.map((group) => (
            <details
              key={group.id}
              open
              className="group mb-6 break-inside-avoid rounded-(--radius-card) border border-line"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <h3 id={group.id} className="text-xl font-semibold">
                  {group.title}
                </h3>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <ul className="px-5 pb-5">
                {group.itemIds.map((id) => (
                  <li
                    key={id}
                    className="border-t border-line py-4 first:border-t-0 first:pt-0"
                  >
                    {entries[id]}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      )}
    </>
  );
}
