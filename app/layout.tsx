import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "UX Ray — UX/UI аудит интерфейсов",
  description:
    "Загрузите скриншот и получите профессиональный UX/UI-аудит с конкретными инсайтами и улучшениями.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={inter.variable} suppressHydrationWarning>
      <body className={`${inter.className} font-sans min-h-screen`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
