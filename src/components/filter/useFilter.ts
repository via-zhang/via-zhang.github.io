"use client";

import Fuse from "fuse.js";
import { useCallback, useMemo, useState } from "react";

// An entry a section can search and filter: its words to search, and the tags its chips match
export type Filterable = { id: string; text: string[]; tags: string[] };

// How closely a word must match: 0 is exact, 1 matches anything
export const FUZZINESS = 0.2;

// Text search plus tag chips, one chip at a time. An entry shows when it matches the search and the selected chip.
// Matches keep the data order.
export function useFilter(items: Filterable[]) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys: ["text"],
        threshold: FUZZINESS,
        ignoreLocation: true,
      }),
    [items],
  );

  const matches = useMemo(() => {
    const search = query.trim();
    const found = search
      ? new Set(fuse.search(search).map((result) => result.item.id))
      : null;
    return new Set(
      items
        .filter(
          (item) =>
            (!found || found.has(item.id)) &&
            (!selected || item.tags.includes(selected)),
        )
        .map((item) => item.id),
    );
  }, [fuse, items, query, selected]);

  const clear = useCallback(() => {
    setQuery("");
    setSelected(null);
  }, []);

  return {
    query,
    setQuery,
    selected,
    // Choosing a chip replaces the selected one; choosing it again clears it
    toggle: (tag: string) =>
      setSelected((current) => (current === tag ? null : tag)),
    clear,
    matches,
  };
}

export type Filter = ReturnType<typeof useFilter>;
