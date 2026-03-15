"use client";

import { cn } from "@/lib/utils";

export interface ScoreCardProps {
  score: number;
  label?: string;
  size?: "default" | "large";
  className?: string;
}

function scoreColor(score: number): string {
  if (score >= 80) return "text-emerald-600 dark:text-emerald-500";
  if (score >= 60) return "text-amber-600 dark:text-amber-500";
  return "text-red-600 dark:text-red-500";
}

export function ScoreCard({
  score,
  label = "Оценка UX",
  size = "default",
  className,
}: ScoreCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card shadow-soft flex flex-col items-center justify-center",
        size === "default" && "p-6 min-h-[120px]",
        size === "large" && "p-8 sm:p-10 min-h-[140px] sm:min-h-[160px]",
        className
      )}
    >
      <span
        className={cn(
          "font-bold tabular-nums tracking-tight",
          size === "default" && "text-4xl",
          size === "large" && "text-5xl sm:text-6xl",
          scoreColor(score)
        )}
      >
        {score}
      </span>
      <span className="text-sm font-medium text-muted-foreground mt-2">
        {label}
      </span>
    </div>
  );
}
