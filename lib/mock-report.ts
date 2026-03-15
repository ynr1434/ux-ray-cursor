import type { AnalysisReport } from "@/types/analysis";

export const MOCK_ANALYSIS_REPORT: AnalysisReport = {
  summary:
    "Интерфейс визуально аккуратный, но слабая визуальная иерархия и плотный вторичный контент усложняют восприятие.",
  ux_score: 76,
  category_scores: {
    ui_quality: 70,
    interaction: 72,
    ux_clarity: 68,
    accessibility: 80,
  },
  critical_issues: [
    {
      title: "Основная кнопка действия не доминирует визуально",
      severity: "high",
      description:
        "Главное действие сливается с окружающими элементами и не выделяется.",
      recommendation:
        "Увеличьте контраст, размер и отступы вокруг основной кнопки.",
    },
    {
      title: "Текстовые блоки слишком плотные",
      severity: "medium",
      description:
        "На экране много плотных текстовых зон, что повышает когнитивную нагрузку.",
      recommendation:
        "Снизьте плотность текста и увеличьте отступы между блоками.",
    },
  ],
  quick_wins: [
    "Усилить контраст основной кнопки",
    "Сократить второстепенный текст",
    "Увеличить отступы между блоками",
  ],
};
