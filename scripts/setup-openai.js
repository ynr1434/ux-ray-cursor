#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const envPath = path.join(root, ".env.local");
const openaiKeysUrl = "https://platform.openai.com/api-keys";

const envContent = `# Ключ OpenAI для реального анализа скриншотов
# Получить ключ: ${openaiKeysUrl}
OPENAI_API_KEY=
`;

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent, "utf8");
  console.log("Создан файл .env.local");
} else {
  const current = fs.readFileSync(envPath, "utf8");
  if (!current.includes("OPENAI_API_KEY")) {
    fs.appendFileSync(envPath, "\nOPENAI_API_KEY=\n", "utf8");
    console.log("В .env.local добавлена строка OPENAI_API_KEY=");
  }
}

const platform = process.platform;
const command =
  platform === "darwin"
    ? `open "${openaiKeysUrl}"`
    : platform === "win32"
      ? `start "" "${openaiKeysUrl}"`
      : `xdg-open "${openaiKeysUrl}"`;

try {
  execSync(command, { stdio: "ignore" });
  console.log("Открыта страница с ключами OpenAI в браузере.");
} catch {
  console.log("Откройте в браузере:", openaiKeysUrl);
}

console.log(`
Что сделать:
1. На странице нажмите "Create new secret key", скопируйте ключ (sk-...).
2. Откройте файл .env.local в корне проекта.
3. Вставьте ключ в строку: OPENAI_API_KEY=sk-ваш_ключ
4. Сохраните файл и перезапустите: npm run dev
`);
