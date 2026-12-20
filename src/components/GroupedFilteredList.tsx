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
  noun: [string, string];
};

// Entries under group headings, with a search box; groups without matches are hidden
export function GroupedFilteredList({
  groups,
  items,
  entries,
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
      <FilterBar filter={filter} noun={noun} total={items.length} />
      {shown.length === 0 ? (
        <NoMatches noun={noun[1]} />
      ) : (
        <div className="columns-1 gap-6 md:columns-2">
          {shown.map((group) => (
            <section
              key={group.id}
              aria-labelledby={group.id}
              className="mb-6 break-inside-avoid rounded-(--radius-card) border border-line p-5"
            >
              <h3 id={group.id} className="mb-4 label">
                {group.title}
              </h3>
              <ul>
                {group.itemIds.map((id) => (
                  <li
                    key={id}
                    className="border-t border-line py-4 first:border-t-0 first:pt-0"
                  >
                    {entries[id]}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
