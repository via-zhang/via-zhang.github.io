"use client";

import {
  type CSSProperties,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from "react";

// Height of one grid row in pixels; each card spans as many rows as its height needs
const ROW_HEIGHT = 4;

// Cards at their natural height, packed into columns while keeping left-to-right reading order.
// Before the script runs the cards sit in plain rows; after, each card spans rows to fit its height,
// so cards added by "Show more" go at the end without moving the ones already shown.
export function MasonryGrid({
  items,
}: {
  items: { id: string; content: ReactNode }[];
}) {
  const gridRef = useRef<HTMLUListElement>(null);
  // Re-measure only when the set of cards changes
  const itemKey = items.map((item) => item.id).join(" ");

  // Cards are measured before the browser paints, so new cards are already in place
  // when something scrolls to them
  useLayoutEffect(() => {
    const grid = gridRef.current!;
    const gap = parseFloat(getComputedStyle(grid).columnGap);
    const fit = (card: Element) => {
      const span = Math.ceil(
        (card.getBoundingClientRect().height + gap) / ROW_HEIGHT,
      );
      card.parentElement!.style.gridRowEnd = `span ${span}`;
    };
    const observer = new ResizeObserver((entries) =>
      entries.forEach((entry) => fit(entry.target)),
    );
    grid.dataset.packed = "true";
    for (const item of grid.children) {
      fit(item.firstElementChild!);
      observer.observe(item.firstElementChild!);
    }
    return () => observer.disconnect();
  }, [itemKey]);

  return (
    <ul
      ref={gridRef}
      style={{ "--row-height": `${ROW_HEIGHT}px` } as CSSProperties}
      className="grid items-start gap-5 data-packed:auto-rows-(--row-height) data-packed:gap-y-0 sm:grid-cols-2 lg:grid-cols-3"
    >
      {items.map((item) => (
        <li key={item.id}>
          <div>{item.content}</div>
        </li>
      ))}
    </ul>
  );
}
