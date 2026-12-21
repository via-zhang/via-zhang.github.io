"use client";

import type { ComponentProps, MouseEvent } from "react";

export function ClickableCard({
  href,
  ...props
}: ComponentProps<"article"> & { href: string }) {
  function handleClick(event: MouseEvent) {
    if (window.getSelection()?.toString()) {
      event.preventDefault();
      return;
    }
    if ((event.target as Element).closest("a, button")) return;
    window.open(href, "_blank", "noopener");
  }

  return <article {...props} onClick={handleClick} />;
}
