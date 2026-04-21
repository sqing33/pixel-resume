import type { Metadata } from "next";
import "@/styles/pixel.css";

export const metadata: Metadata = {
  title: "Pixel Resume - 像素风 RPG 角色面板简历生成器",
  description: "将传统简历转化为 RPG 角色面板，用像素风格展示你的职业技能",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen" style={{ backgroundColor: '#1a1a2e' }}>
        {children}
      </body>
    </html>
  );
}
