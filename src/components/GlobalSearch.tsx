"use client";

import Fuse from "fuse.js";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { FUZZINESS } from "@/components/filter/useFilter";
import type { SearchEntry } from "@/lib/searchIndex";

const INDEX_URL = "/search.json";
const MAX_RESULTS = 20;

// Site-wide search: a button in the navigation bar, or Ctrl+K (⌘K on a Mac), opens it.
// Follows the ARIA combobox pattern: arrow keys move through results, Enter opens one.
export function GlobalSearch() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [fuse, setFuse] = useState<Fuse<SearchEntry>>();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = query.trim()
    ? (fuse?.search(query.trim(), { limit: MAX_RESULTS }).map((r) => r.item) ??
      [])
    : [];

  async function open() {
    dialogRef.current!.showModal();
    if (fuse) return;
    const entries: SearchEntry[] = await (await fetch(INDEX_URL)).json();
    setFuse(
      new Fuse(entries, {
        keys: [
          { name: "title", weight: 3 },
          { name: "description", weight: 1.5 },
          { name: "text", weight: 1 },
          { name: "type", weight: 0.5 },
        ],
        threshold: FUZZINESS,
        ignoreLocation: true,
      }),
    );
  }

  function close() {
    dialogRef.current!.close();
  }

  function go(entry: SearchEntry) {
    close();
    setQuery("");
    // Results open in a new tab, like every link on the site
    window.open(entry.href, "_blank");
  }

  // Ctrl+K or ⌘K opens and closes search from anywhere
  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        if (dialogRef.current!.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  });

  function handleKeyDown(event: KeyboardEvent) {
    if (results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((active + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((active - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(results[active]);
    }
  }

  const status = !query.trim()
    ? "Search projects, maps, skills, experience, reflections and accomplishments."
    : !fuse
      ? "Loading…"
      : `${results.length} ${results.length === 1 ? "result" : "results"}`;

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-3 text-sm text-ink-muted transition-colors hover:border-ink hover:text-ink"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="sr-only sm:not-sr-only">Search</span>
        <kbd
          aria-hidden="true"
          className="hidden rounded border border-line px-1.5 font-sans text-xs xl:inline"
        >
          Ctrl K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search the site"
        onClick={(event) => event.target === dialogRef.current && close()}
        className="mx-auto mt-[10vh] w-[min(40rem,calc(100%-2rem))] rounded-(--radius-card) border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-navy/40"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5 shrink-0 text-ink-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            role="combobox"
            aria-label="Search"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={
              results.length > 0 ? `search-result-${active}` : undefined
            }
            aria-autocomplete="list"
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search the site"
            className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-ink-muted"
          />
          <button
            type="button"
            onClick={close}
            className="shrink-0 rounded border border-line px-2 py-0.5 text-xs text-ink-muted hover:text-ink"
          >
            Esc
            <span className="sr-only"> to close search</span>
          </button>
        </div>

        <p role="status" className="px-4 pt-3 pb-2 text-sm text-ink-muted">
          {status}
        </p>
        <ul
          id="search-results"
          role="listbox"
          aria-label="Results, each opens in a new tab"
          className="max-h-[60vh] overflow-y-auto px-2 pb-2"
        >
          {results.map((entry, index) => (
            <li
              key={`${entry.type}-${entry.href}-${entry.title}`}
              id={`search-result-${index}`}
              role="option"
              aria-selected={index === active}
              onClick={() => go(entry)}
              onMouseMove={() => setActive(index)}
              className="cursor-pointer rounded-lg px-3 py-2.5 aria-selected:bg-surface"
            >
              <span className="mr-2 label">{entry.type}</span>
              <span className="font-semibold">{entry.title}</span>
              <span className="mt-0.5 line-clamp-1 block text-sm text-ink-muted">
                {entry.description}
              </span>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
