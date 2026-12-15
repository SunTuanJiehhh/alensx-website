import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteMotion from "@/components/SiteMotion";
import { PreviewLinks } from "@/components/SiteLink";

import { SITE_URL } from "@/content/urls";
import { plans } from "@/content/editorial";
const SITE_NAME = "AlensX";
const SITE_DESCRIPTION = "AlensX 面向跨境卖家做 AEO（Agentic Engine Optimization）。持续向亚马逊购物助手提问，测出商品在哪些购买需求下被提到、在哪些场景缺席，并给出可执行的修改清单。";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "让 Alexa 推荐你的商品 · AlensX", template: "%s｜AlensX" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "zh_CN",
    url: SITE_URL,
    title: "让 Alexa 推荐你的商品 · AlensX",
    description: SITE_DESCRIPTION,
    images: [{ url: "/assets/og-card.png", width: 1200, height: 630, alt: "AlensX · 争取 Alexa 推荐，获得 Alexa 流量，赢得 Alexa 转化。" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "让 Alexa 推荐你的商品 · AlensX",
    description: SITE_DESCRIPTION,
    images: ["/assets/og-card.png"]
  }
};

// 结构化数据：让搜索引擎与 AI 正确识别实体、产品与常见问答
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": SITE_URL + "/#organization",
      name: "AlensX",
      url: SITE_URL,
      description: "AlensX 由香港人工智能金融科技实验室（AIFT）研究团队研发，实验室孵化的初创公司 Tolo Analytics 负责商业化运营。",
      parentOrganization: { "@type": "Organization", name: "Tolo Analytics Limited" },
      logo: SITE_URL + "/assets/logo-dark.png"
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "/#website",
      url: SITE_URL,
      name: "AlensX",
      inLanguage: "zh-CN",
      publisher: { "@id": SITE_URL + "/#organization" }
    },
    {
      "@type": "Product",
      name: "AlensX",
      description: SITE_DESCRIPTION,
      brand: { "@type": "Brand", name: "AlensX" },
      category: "Agentic Engine Optimization",
      offers: plans.map(plan => ({
        "@type": "Offer", name: plan.name + plan.unit, priceCurrency: "CNY",
        price: plan.fee.replace(/[^0-9.]/g, ""), url: SITE_URL + "/pricing/#plans"
      }))
    }
  ]
};

export const siteViewport: Viewport = {
  width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "dark light",
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { color: "#000000" }],
};

const previewTheme = `
  if (new URLSearchParams(location.search).get("theme") === "dark") {
    document.documentElement.dataset.previewTheme = "dark";
  }
`;

const homeIntro = `
  const lightArtwork = !document.documentElement.dataset.previewTheme && matchMedia("(prefers-color-scheme: light)").matches;
  if (Element.prototype.animate && matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      (!location.hash || location.hash === '#top') && !scrollY && performance.getEntriesByType("navigation")[0]?.type !== "back_forward") {
    document.documentElement.setAttribute('data-light-drawing','');
    window.alensDrawingStart = document.timeline.currentTime ?? performance.now();
    setTimeout(() => document.documentElement.removeAttribute('data-light-drawing'), 3100);
  }
  const artwork = document.createElement("link");
  artwork.rel = "preload";
  artwork.as = "image";
  artwork.fetchPriority = "high";
  artwork.href = lightArtwork ? "/assets/hero-light.webp?v=20261203c" : "/vendor/optical-exposure-03.8/phase-01.webp";
  document.head.append(artwork);
`;

export default function SiteDocument({ home = false, children }: { home?: boolean; children: ReactNode }) {
  return <html lang="zh-CN" suppressHydrationWarning>
    <head>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <link rel="preload" href="/fonts/alens-inter-1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/fonts/alens-han-2.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/fonts/alens-han-3.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <script dangerouslySetInnerHTML={{ __html: previewTheme + (home ? homeIntro : "") }} />
    </head>
    <body className={home ? "home-page" : "platform-page"}>
      <PreviewLinks>
        <a className="skip" href={home ? "#hero-title" : "#platform-main"}>跳至正文</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteMotion home={home} />
      </PreviewLinks>
    </body>
  </html>;
}
