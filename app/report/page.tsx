"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreCard } from "@/components/ScoreCard";
import { IssueCard } from "@/components/IssueCard";
import { CategoryScores } from "@/components/CategoryScores";
import { QuickWinsList } from "@/components/QuickWinsList";
import type { AnalysisReport } from "@/types/analysis";

const STORAGE_KEY = "ux-ray-report";

export default function ReportPage() {
  const router = useRouter();
  const [data, setData] = useState<{
    report: AnalysisReport;
    imageDataUrl: string;
    source?: "openai" | "mock";
  } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || typeof window === "undefined") return;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          report: AnalysisReport;
          imageDataUrl: string;
          source?: "openai" | "mock";
        };
        setData(parsed);
      }
    } catch {
      setData(null);
    }
  }, [mounted]);

  const clearStorage = useCallback(() => {
    if (typeof window !== "undefined") sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  if (!mounted) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <div className="h-8 w-8 rounded-full border-2 border-muted border-t-foreground animate-spin mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Загрузка...</p>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container max-w-lg mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 tracking-tight">
            Отчёт не найден
          </h1>
          <p className="text-muted-foreground mb-8 max-w-sm mx-auto leading-relaxed">
            Загрузите скриншот на главной странице и запустите анализ.
          </p>
          <Button size="lg" onClick={() => { clearStorage(); router.push("/"); }}>
            На главную
          </Button>
        </div>
      </main>
    );
  }

  const { report, imageDataUrl, source } = data;
  const isDemoReport = source === "mock";

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-14">
        {isDemoReport && (
          <div
            className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200"
            role="status"
          >
            <strong>Демо-отчёт.</strong> Чтобы анализировать ваш скриншот через ИИ, в терминале выполните:{" "}
            <code className="rounded bg-amber-100 px-1 dark:bg-amber-900/50">npm run setup</code>
            {" "}— откроется страница, где взять ключ, и подсказки что делать дальше.
          </div>
        )}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Результаты аудита
          </h1>
          <Button
            variant="outline"
            onClick={() => { clearStorage(); router.push("/"); }}
            className="w-full sm:w-auto shrink-0"
          >
            Анализировать другой экран
          </Button>
        </div>

        {/* Screenshot preview */}
        <Card className="mb-10 sm:mb-12 overflow-hidden shadow-soft-lg">
          <CardHeader className="pb-4">
            <CardTitle>Скриншот</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative rounded-xl border border-border bg-muted/20 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageDataUrl}
                alt="Проанализированный интерфейс"
                className="w-full max-h-[360px] object-contain object-center"
              />
            </div>
          </CardContent>
        </Card>

        {/* UX Score */}
        <section className="mb-10 sm:mb-12" aria-label="Оценка UX">
          <ScoreCard score={report.ux_score} label="Оценка UX" size="large" />
        </section>

        {/* Summary */}
        <Card className="mb-10 sm:mb-12 shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle>Резюме</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-muted-foreground leading-relaxed text-[15px]">
              {report.summary}
            </p>
          </CardContent>
        </Card>

        {/* Critical Issues */}
        {report.critical_issues.length > 0 && (
          <section className="mb-10 sm:mb-12" aria-label="Критические замечания">
            <h2 className="text-base font-semibold text-foreground mb-4">
              Критические замечания
            </h2>
            <div className="space-y-4">
              {report.critical_issues.map((issue, i) => (
                <IssueCard key={i} issue={issue} />
              ))}
            </div>
          </section>
        )}

        {/* Category Scores */}
        <section className="mb-10 sm:mb-12" aria-label="Оценки по категориям">
          <CategoryScores scores={report.category_scores} />
        </section>

        {/* Quick Wins */}
        {report.quick_wins.length > 0 && (
          <section className="mb-10 sm:mb-12" aria-label="Быстрые победы">
            <QuickWinsList items={report.quick_wins} />
          </section>
        )}

        <div className="pt-6 border-t border-border">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => { clearStorage(); router.push("/"); }}
            className="w-full sm:w-auto"
          >
            Вернуться и проанализировать другой экран
          </Button>
        </div>
      </div>
    </main>
  );
}
