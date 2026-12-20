"use client";

import type { MouseEvent, ReactNode } from "react";

// On touch screens, the first tap on a hexagon shows its title and the second tap opens the link.
// Devices with hover show the title on hover and focus through CSS, so this only handles taps.
export function TapToReveal({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(hover: hover)").matches) return;

    const link = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-hex]",
    );
    if (!link || link.dataset.revealed === "true") return;

    event.preventDefault();
    event.currentTarget
      .querySelectorAll<HTMLElement>("[data-revealed='true']")
      .forEach((other) => (other.dataset.revealed = "false"));
    link.dataset.revealed = "true";
  }

  return (
    <div className={className} onClick={handleClick}>
      {children}
    </div>
  );
}
