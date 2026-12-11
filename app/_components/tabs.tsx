"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/app/_lib/utils";

export function Tabs({
  tabs,
  defaultActive = 0,
}: {
  tabs: { label: string; content: ReactNode }[];
  defaultActive?: number;
}) {
  const [active, setActive] = useState(defaultActive);

  return (
    <div>
      <div
        role="tablist"
        className="mb-4 flex gap-1 overflow-auto border-b border-line"
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-[11px] transition-colors",
              i === active
                ? "border-primary font-bold text-ink"
                : "border-transparent text-ink-soft hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{tabs[active]?.content}</div>
    </div>
  );
}
