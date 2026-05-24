import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 算法工程师面试平台",
  description: "AI Agent driven mock interview platform for algorithm engineers."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

