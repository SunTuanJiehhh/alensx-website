import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "AlensX — 让 Alexa 推荐你的商品",
    template: "%s · AlensX",
  },
  description:
    "AlensX 围绕亚马逊 Alexa for Shopping 做 AEO（Agentic Engine Optimization）分析，帮助卖家看清商品在 AI 购物助手中的推荐表现。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a className="skip" href="#main">
          跳至正文
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
