"use client";

import type { CriticalIssue } from "@/types/analysis";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SEVERITY_LABELS } from "@/lib/utils";

export interface IssueCardProps {
  issue: CriticalIssue;
  className?: string;
}

export function IssueCard({ issue, className }: IssueCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-semibold text-foreground leading-snug text-[15px]">
            {issue.title}
          </h4>
          <Badge severity={issue.severity} className="shrink-0">
          {SEVERITY_LABELS[issue.severity] ?? issue.severity}
        </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {issue.description}
        </p>
        <div className="rounded-lg bg-muted/50 border border-border p-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
            Рекомендация
          </p>
          <p className="text-sm text-foreground leading-relaxed">
            {issue.recommendation}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
