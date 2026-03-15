import * as React from "react";
import { cn } from "@/lib/utils";
import type { IssueSeverity } from "@/types/analysis";

const severityStyles: Record<IssueSeverity, string> = {
  high:
    "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 border-red-100 dark:border-red-900/50",
  medium:
    "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/50",
  low:
    "bg-muted text-muted-foreground border-border",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  severity?: IssueSeverity;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, severity, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-wider",
        severity && severityStyles[severity],
        !severity && "bg-secondary text-secondary-foreground border-border",
        className
      )}
      {...props}
    />
  )
);
Badge.displayName = "Badge";

export { Badge };
