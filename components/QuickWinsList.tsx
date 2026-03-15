"use client";

import { cn } from "@/lib/utils";

export interface QuickWinsListProps {
  items: string[];
  className?: string;
}

export function QuickWinsList({ items, className }: QuickWinsListProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <h3 className="text-base font-semibold text-foreground">
        Быстрые победы
      </h3>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3.5 text-sm text-foreground shadow-soft"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground font-semibold text-xs tabular-nums">
              {i + 1}
            </span>
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
