"use client";

import { type ReactNode, useState } from "react";
import { Tabs } from "@/components/Tabs";

// Linked map images with a switch in the top-right corner to choose one
export function MapViews({
  title,
  views,
}: {
  title: string;
  views: { label: string; content: ReactNode }[];
}) {
  const [selected, setSelected] = useState(0);
  return (
    <div className="relative">
      <Tabs
        label={title}
        tabs={views}
        selected={selected}
        onSelect={setSelected}
        listClassName="absolute top-3 right-3 z-10 shadow-sm"
      />
    </div>
  );
}
