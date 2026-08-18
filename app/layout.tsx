import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "个人作品集",
  description: "视觉设计、UI 设计与空间改造项目作品集。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
