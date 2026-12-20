"use client";

import { type ReactNode, useState } from "react";
import { FilterBar, NoMatches } from "@/components/filter/FilterBar";
import { type Filterable, useFilter } from "@/components/filter/useFilter";
import { MasonryGrid } from "@/components/MasonryGrid";
import { ShowMoreButton } from "@/components/ShowMoreButton";

type FilteredListProps = {
  items: Filterable[];
  // Entries rendered on the server, by id
  entries: Record<string, ReactNode>;
  tags?: readonly string[];
  // Section heading shown beside the search box; without one, the list has no search or chips
  heading?: ReactNode;
  noun: [string, string];
  // How many entries show before "Show more"; all when left out
  limit?: number;
  // Cards at natural height in columns, or a plain list styled by itemClassName
  layout?: "masonry" | "list";
  itemClassName?: string;
};

// Server-rendered entries with optional search, chips and "Show more"
export function FilteredList({
  items,
  entries,
  tags,
  heading,
  noun,
  limit,
  layout = "list",
  itemClassName,
}: FilteredListProps) {
  const filter = useFilter(items);
  const [expanded, setExpanded] = useState(false);
  const matches = items.filter((item) => filter.matches.has(item.id));
  const shown = expanded ? matches : matches.slice(0, limit);

  return (
    <>
      {heading && (
        <FilterBar
          filter={filter}
          heading={heading}
          tags={tags}
          noun={noun}
          total={items.length}
        />
      )}
      {matches.length === 0 ? (
        <NoMatches noun={noun[1]} />
      ) : layout === "masonry" ? (
        <MasonryGrid
          items={shown.map((item) => ({
            id: item.id,
            content: entries[item.id],
          }))}
        />
      ) : (
        <ul>
          {shown.map((item) => (
            <li key={item.id} className={itemClassName}>
              {entries[item.id]}
            </li>
          ))}
        </ul>
      )}
      {limit !== undefined && matches.length > limit && (
        <ShowMoreButton
          expanded={expanded}
          hiddenCount={matches.length - limit}
          noun={noun[1]}
          onToggle={() => setExpanded(!expanded)}
        />
      )}
    </>
  );
}
