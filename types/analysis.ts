export type InterfaceType = "mobile_app" | "website" | "dashboard" | "other";

export type IssueSeverity = "high" | "medium" | "low";

export interface CriticalIssue {
  title: string;
  severity: IssueSeverity;
  description: string;
  recommendation: string;
}

export interface CategoryScores {
  ui_quality: number;
  interaction: number;
  ux_clarity: number;
  accessibility: number;
}

export interface AnalysisReport {
  summary: string;
  ux_score: number;
  category_scores: CategoryScores;
  critical_issues: CriticalIssue[];
  quick_wins: string[];
}

export interface AnalyzeRequest {
  imageBase64: string;
  interfaceType: InterfaceType;
}
