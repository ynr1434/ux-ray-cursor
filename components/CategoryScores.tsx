"use client";

import type { CategoryScores as CategoryScoresType } from "@/types/analysis";
import { cn } from "@/lib/utils";

const LABELS: Record<keyof CategoryScoresType, string> = {
  ui_quality: "Качество UI",
  interaction: "Взаимодействие",
  ux_clarity: "Ясность UX",
  accessibility: "Доступность",
};

export interface CategoryScoresProps {
  scores: CategoryScoresType;
  className?: string;
}

function scoreColor(score: number): string {
  if (score >= 80) return "bg-emerald-500";
  if (score >= 60) return "bg-amber-500";
  return "bg-red-500";
}

export function CategoryScores({ scores, className }: CategoryScoresProps) {
  const entries = Object.entries(scores) as [keyof CategoryScoresType, number][];

  return (
    <div className={cn("space-y-5", className)}>
      <h3 className="text-base font-semibold text-foreground">
        Оценки по категориям
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {entries.map(([key, value]) => (
          <div
            key={key}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-sm font-medium text-foreground">
                {LABELS[key]}
              </span>
              <span className="text-sm font-bold tabular-nums text-foreground">
                {value}
              </span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all", scoreColor(value))}
                style={{ width: `${Math.min(100, value)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
