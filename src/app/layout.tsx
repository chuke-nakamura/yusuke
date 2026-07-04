import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Career Motivation Curve | 自己分析モチベーション曲線",
  description:
    "これまでの出来事・感情・成長を時系列で整理し、自分だけのキャリア曲線を作成します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
