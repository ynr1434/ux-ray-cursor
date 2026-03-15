import { z } from "zod";

const interfaceTypeEnum = z.enum([
  "mobile_app",
  "website",
  "dashboard",
  "other",
]);

export const analyzeRequestSchema = z.object({
  imageBase64: z
    .string()
    .min(1, "imageBase64 is required")
    .refine((v) => v.startsWith("data:image/"), "imageBase64 must be a data URL for an image"),
  interfaceType: interfaceTypeEnum,
});

export type AnalyzeRequestInput = z.infer<typeof analyzeRequestSchema>;

const issueSeverityEnum = z.enum(["high", "medium", "low"]);

const criticalIssueSchema = z.object({
  title: z.string(),
  severity: issueSeverityEnum,
  description: z.string(),
  recommendation: z.string(),
}).passthrough();

const categoryScoresSchema = z.object({
  ui_quality: z.coerce.number().min(0).max(100),
  interaction: z.coerce.number().min(0).max(100),
  ux_clarity: z.coerce.number().min(0).max(100),
  accessibility: z.coerce.number().min(0).max(100),
}).passthrough();

export const analysisReportSchema = z.object({
  summary: z.string(),
  ux_score: z.coerce.number().min(0).max(100),
  category_scores: categoryScoresSchema,
  critical_issues: z.array(criticalIssueSchema),
  quick_wins: z.array(z.string()),
}).passthrough();

export type AnalysisReportOutput = z.infer<typeof analysisReportSchema>;
