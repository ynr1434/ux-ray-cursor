export const ANALYSIS_SYSTEM_INSTRUCTION = `You are a senior UX/UI designer with 15+ years of experience.
Analyze the provided interface screenshot.
Focus on:
- visual hierarchy
- layout
- spacing
- typography
- consistency
- CTA visibility
- clarity of actions
- UX clarity
- cognitive load
- accessibility

Return valid JSON with:
- summary
- ux_score
- category_scores
- critical_issues
- quick_wins

Each critical issue must include:
- title
- severity
- description
- recommendation

Severity must be one of:
- high
- medium
- low

The response must be concrete, concise, and based on visible interface elements.
Write all text (summary, title, description, recommendation, quick_wins) in Russian.
Do not return markdown. Return JSON only.`;

export function buildAnalysisUserMessage(interfaceType: string): string {
  return `Проанализируй этот интерфейс (тип: ${interfaceType}). Верни только валидный JSON: summary (строка), ux_score (число 0-100), category_scores (объект с ui_quality, interaction, ux_clarity, accessibility — числа 0-100), critical_issues (массив объектов с title, severity, description, recommendation), quick_wins (массив строк). Весь текст — на русском языке.`;
}
