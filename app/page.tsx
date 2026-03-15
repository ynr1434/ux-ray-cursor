"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { UploadDropzone } from "@/components/UploadDropzone";
import { InterfaceTypeSelector } from "@/components/InterfaceTypeSelector";
import { LoadingAnalysisCard } from "@/components/LoadingAnalysisCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { InterfaceType } from "@/types/analysis";
import { compressImageDataUrl } from "@/lib/utils";

export default function HomePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [interfaceType, setInterfaceType] = useState<InterfaceType | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canAnalyze = imageDataUrl && interfaceType && !isAnalyzing;

  async function handleAnalyze() {
    if (!imageDataUrl || !interfaceType) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const imageToSend = await compressImageDataUrl(imageDataUrl);
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: imageToSend,
          interfaceType,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Ошибка анализа");
      }
      const { _source: source, ...report } = data;
      if (typeof window !== "undefined") {
        sessionStorage.setItem(
          "ux-ray-report",
          JSON.stringify({ report, imageDataUrl, source: source ?? "mock" })
        );
      }
      router.push("/report");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Произошла ошибка");
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16 md:py-20">
        <header className="text-center mb-12 sm:mb-16">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">
            UX Ray
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-[2.5rem] font-bold text-foreground tracking-tight leading-tight max-w-xl mx-auto">
            Насколько хорош ваш интерфейс?
          </h1>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Загрузите скриншот и получите профессиональный UX/UI-аудит с
            конкретными инсайтами и улучшениями.
          </p>
        </header>

        <Card className="shadow-soft-lg">
          <CardHeader className="space-y-0.5">
            <CardTitle>Скриншот интерфейса</CardTitle>
            <CardDescription>
              Перетащите файл в зону или нажмите для выбора
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-7">
            <UploadDropzone
              value={imageDataUrl}
              onChange={setImageDataUrl}
              inputRef={fileInputRef}
            />
            <InterfaceTypeSelector
              value={interfaceType}
              onChange={setInterfaceType}
              disabled={isAnalyzing}
            />
            {error && (
              <p className="text-sm text-destructive font-medium" role="alert">
                {error}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button
                size="lg"
                onClick={() => fileInputRef.current?.click()}
                disabled={isAnalyzing}
                className="flex-1 sm:flex-initial"
              >
                Загрузить скриншот
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={handleAnalyze}
                disabled={!canAnalyze}
                className="flex-1 sm:flex-initial"
              >
                {isAnalyzing ? "Анализ..." : "Анализировать интерфейс"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              Поддерживаются интерфейсы мобильных приложений, сайтов и
              дашбордов.
            </p>
          </CardContent>
        </Card>

        {isAnalyzing && (
          <div className="mt-10">
            <LoadingAnalysisCard />
          </div>
        )}
      </div>
    </main>
  );
}
