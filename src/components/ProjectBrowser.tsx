"use client";

import { type ReactNode, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { FilterBar, NoMatches } from "@/components/filter/FilterBar";
import { type Filterable, useFilter } from "@/components/filter/useFilter";
import { MasonryGrid } from "@/components/MasonryGrid";
import { ShowMoreButton } from "@/components/ShowMoreButton";
import { Tabs } from "@/components/Tabs";
import { projectAnchor } from "@/lib/navigation";

export type ProjectItem = Filterable & { kind: "led" | "contributed" };

type ProjectBrowserProps = {
  items: ProjectItem[];
  // Cards rendered on the server, by project slug
  cards: Record<string, ReactNode>;
  // Section heading shown beside the search box
  heading: ReactNode;
  // Chip labels
  tags: readonly string[];
  // How many cards each tab shows before "Show more"
  limit: number;
};

const TABS = [
  { kind: "led", label: "Projects I've Led" },
  { kind: "contributed", label: "Projects I've Contributed To" },
] as const;

// Led and contributed projects in tabs, with a search box and tag chips that apply to both
export function ProjectBrowser({
  items,
  cards,
  heading,
  tags,
  limit,
}: ProjectBrowserProps) {
  const filter = useFilter(items);
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState(0);
  const { clear } = filter;

  // Links to a project's card (from the hero hexagons) show the card even when it is
  // filtered out, in the other tab or behind "Show more", then scroll to it
  useEffect(() => {
    function reveal(hash: string) {
      const item = items.find(
        (entry) => `#${projectAnchor(entry.id)}` === hash,
      );
      if (!item) return false;
      flushSync(() => {
        clear();
        setTab(TABS.findIndex(({ kind }) => kind === item.kind));
        setExpanded(true);
      });
      const card = document.getElementById(projectAnchor(item.id))!;
      card.scrollIntoView();
      // The card glows briefly so it stands out among the others
      card.dataset.highlighted = "true";
      card.addEventListener(
        "animationend",
        () => delete card.dataset.highlighted,
        { once: true },
      );
      // Keyboard and screen reader users land on the card's link
      card.querySelector("a")?.focus({ preventScroll: true });
      return true;
    }

    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented) return;
      const link = (event.target as Element).closest("a");
      const hash = link?.getAttribute("href");
      if (hash && reveal(hash)) {
        event.preventDefault();
        history.replaceState(null, "", hash);
      }
    }

    reveal(location.hash);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [items, clear]);

  return (
    <>
      <FilterBar
        filter={filter}
        heading={heading}
        tags={tags}
        noun={["project", "projects"]}
        total={items.length}
      />
      <Tabs
        label="Projects"
        selected={tab}
        onSelect={setTab}
        tabs={TABS.map(({ kind, label }) => {
          const matches = items.filter(
            (item) => item.kind === kind && filter.matches.has(item.id),
          );
          const shown = expanded ? matches : matches.slice(0, limit);
          return {
            label,
            content:
              matches.length === 0 ? (
                <NoMatches noun="projects" />
              ) : (
                <>
                  <MasonryGrid
                    items={shown.map((item) => ({
                      id: item.id,
                      content: cards[item.id],
                    }))}
                  />
                  {matches.length > limit && (
                    <ShowMoreButton
                      expanded={expanded}
                      hiddenCount={matches.length - limit}
                      noun="projects"
                      onToggle={() => setExpanded(!expanded)}
                    />
                  )}
                </>
              ),
          };
        })}
      />
    </>
  );
}
