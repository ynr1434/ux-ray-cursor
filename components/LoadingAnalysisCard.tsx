"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const MESSAGES = [
  "Анализируем интерфейс...",
  "Проверяем визуальную иерархию...",
  "Оцениваем ясность UX...",
  "Формируем отчёт...",
];

export interface LoadingAnalysisCardProps {
  className?: string;
}

export function LoadingAnalysisCard({ className }: LoadingAnalysisCardProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <Card className={cn("overflow-hidden shadow-soft-lg", className)}>
      <CardContent className="flex flex-col items-center justify-center py-20 px-6 sm:py-24">
        <div className="relative h-14 w-14 mb-8">
          <div className="absolute inset-0 rounded-full border-2 border-muted" />
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-foreground animate-spin"
            style={{ animationDuration: "0.9s" }}
          />
        </div>
        <p className="text-base font-medium text-foreground transition-opacity duration-300">
          {MESSAGES[index]}
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Обычно это занимает несколько секунд
        </p>
      </CardContent>
    </Card>
  );
}
