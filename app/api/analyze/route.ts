import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import type { AnalysisReport } from "@/types/analysis";
import { MOCK_ANALYSIS_REPORT } from "@/lib/mock-report";
import {
  analyzeRequestSchema,
  analysisReportSchema,
} from "@/lib/analyze-schema";
import {
  ANALYSIS_SYSTEM_INSTRUCTION,
  buildAnalysisUserMessage,
} from "@/lib/analysis-prompt";

function getFallbackReport(): AnalysisReport {
  return { ...MOCK_ANALYSIS_REPORT };
}

function extractJson(raw: string): unknown {
  let s = raw.trim();
  const codeBlock = /^```(?:json)?\s*([\s\S]*?)```\s*$/;
  const m = s.match(codeBlock);
  if (m) s = m[1].trim();
  return JSON.parse(s) as unknown;
}

async function runOpenAIAnalysis(
  imageBase64: string,
  interfaceType: string
): Promise<AnalysisReport | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    console.warn("[UX Ray] OPENAI_API_KEY не задан, используется демо-отчёт.");
    return null;
  }

  const openai = new OpenAI({ apiKey });

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: ANALYSIS_SYSTEM_INSTRUCTION },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: imageBase64 },
            },
            {
              type: "text",
              text: buildAnalysisUserMessage(interfaceType),
            },
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 2048,
    });

    const raw = response.choices[0]?.message?.content;
    if (!raw || typeof raw !== "string") {
      console.warn("[UX Ray] OpenAI вернул пустой ответ.");
      return null;
    }

    let parsed: unknown;
    try {
      parsed = extractJson(raw);
    } catch (e) {
      console.warn("[UX Ray] Не удалось распарсить JSON от OpenAI:", String(e));
      return null;
    }

    const result = analysisReportSchema.safeParse(parsed);
    if (result.success) return result.data as AnalysisReport;

    console.warn("[UX Ray] Ответ OpenAI не прошёл проверку схемы:", result.error.flatten());
    return null;
  } catch (e) {
    console.error("[UX Ray] Ошибка OpenAI:", e instanceof Error ? e.message : e);
    return null;
  }
}

async function runMockAnalysis(): Promise<AnalysisReport> {
  await new Promise((r) => setTimeout(r, 1800));
  return getFallbackReport();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const parsed = analyzeRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request: imageBase64 and interfaceType required" },
        { status: 400 }
      );
    }

    const { imageBase64, interfaceType } = parsed.data;

    const openAIResult = await runOpenAIAnalysis(imageBase64, interfaceType);
    const report = openAIResult ?? (await runMockAnalysis());
    const source = openAIResult !== null ? "openai" : "mock";
    if (source === "openai") console.log("[UX Ray] Отчёт сформирован через OpenAI.");
    return NextResponse.json({
      ...report,
      _source: source,
    });
  } catch (e) {
    console.error("Analyze API error:", e);
    return NextResponse.json(
      { ...getFallbackReport(), _source: "mock" },
      { status: 200 }
    );
  }
}
