"use client";

import type { InterfaceType } from "@/types/analysis";
import { INTERFACE_TYPE_LABELS } from "@/lib/utils";
import { cn } from "@/lib/utils";

const OPTIONS: InterfaceType[] = [
  "mobile_app",
  "website",
  "dashboard",
  "other",
];

export interface InterfaceTypeSelectorProps {
  value: InterfaceType | null;
  onChange: (value: InterfaceType) => void;
  className?: string;
  disabled?: boolean;
}

export function InterfaceTypeSelector({
  value,
  onChange,
  className,
  disabled,
}: InterfaceTypeSelectorProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <label className="text-sm font-medium text-foreground block">
        Тип интерфейса
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            disabled={disabled}
            className={cn(
              "rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
              value === option
                ? "border-foreground/20 bg-foreground/5 text-foreground"
                : "border-border bg-muted/30 text-muted-foreground hover:border-foreground/15 hover:bg-muted/50",
              disabled && "opacity-60 cursor-not-allowed"
            )}
          >
            {INTERFACE_TYPE_LABELS[option] ?? option}
          </button>
        ))}
      </div>
    </div>
  );
}
