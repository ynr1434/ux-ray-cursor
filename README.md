# UX Ray

Минимальный MVP веб-приложения для UX/UI-аудита интерфейсов по скриншоту: загрузка изображения, выбор типа интерфейса, анализ через API и структурированный отчёт.

## Стек

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Компоненты в стиле shadcn/ui (без Radix)

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Сборка:

```bash
npm run build
npm start
```

## Структура проекта (созданные файлы)

```
ux-ray/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts       # POST /api/analyze — валидация, mock или AI
│   ├── report/
│   │   └── page.tsx           # Страница отчёта
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Главная: загрузка + тип + анализ
├── components/
│   ├── ui/
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── CategoryScores.tsx
│   ├── InterfaceTypeSelector.tsx
│   ├── IssueCard.tsx
│   ├── LoadingAnalysisCard.tsx
│   ├── QuickWinsList.tsx
│   ├── ScoreCard.tsx
│   └── UploadDropzone.tsx
├── lib/
│   ├── mock-report.ts         # Mock-данные для отчёта
│   └── utils.ts
├── types/
│   └── analysis.ts            # Типы отчёта и запроса
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Где добавить OpenAI API ключ

1. Создайте файл `.env.local` в корне проекта (он в `.gitignore`).
2. Добавьте переменную:

```env
OPENAI_API_KEY=sk-...
```

Если `OPENAI_API_KEY` не задан, используется **mock-ответ** из `lib/mock-report.ts` (приложение работает без бэкенда).

## Где подключить реальный AI (OpenAI Vision)

Файл: **`app/api/analyze/route.ts`**.

Функция `runAIAnalysis(imageBase64, interfaceType)`:

- Сейчас: при наличии `process.env.OPENAI_API_KEY` можно вызвать API (заглушка), иначе возвращается `MOCK_ANALYSIS_REPORT`.
- Чтобы подключить OpenAI Vision:
  1. Установите `openai`: `npm install openai`.
  2. В `runAIAnalysis` отправьте изображение (base64 или URL) и текст с типом интерфейса в чат с моделью с vision (например, `gpt-4o`).
  3. Попросите модель вернуть JSON в формате из `types/analysis.ts` (`AnalysisReport`).
  4. Распарсьте ответ и верните объект типа `AnalysisReport`.

Пример места вставки (псевдокод):

```ts
if (apiKey) {
  const openai = new OpenAI({ apiKey });
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        content: [
          { type: "image_url", image_url: { url: imageBase64 } },
          { type: "text", text: `Analyze this ${interfaceType} UI and return JSON matching AnalysisReport type.` },
        ],
      },
    ],
    response_format: { type: "json_object" },
  });
  return JSON.parse(response.choices[0].message.content) as AnalysisReport;
}
```

Формат ответа API описан в `types/analysis.ts` и совпадает с примером из задания (`summary`, `ux_score`, `category_scores`, `critical_issues`, `quick_wins`).

## Что не реализовано (по ТЗ)

- Авторизация, БД, платежи, история, экспорт, команды.
