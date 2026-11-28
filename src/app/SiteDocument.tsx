import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteMotion from "@/components/SiteMotion";
import { PreviewLinks } from "@/components/SiteLink";

export const siteMetadata: Metadata = {
  title: { default: "让 Alexa 推荐你的商品 · AlensX", template: "%s｜AlensX" },
  description: "AlensX 面向跨境卖家做 AEO（Agentic Engine Optimization）。持续向亚马逊购物助手提问，测出商品在哪些购买需求下被提到、在哪些场景缺席，并给出可执行的修改清单。",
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
  if (Element.prototype.animate && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    document.documentElement.setAttribute("data-intro-pending", "");
    setTimeout(() => document.documentElement.removeAttribute("data-intro-pending"), 3000);
  }
  const lightArtwork = !document.documentElement.dataset.previewTheme && matchMedia("(prefers-color-scheme: light)").matches;
  const artwork = document.createElement("link");
  artwork.rel = "preload";
  artwork.as = "image";
  artwork.fetchPriority = "high";
  artwork.href = lightArtwork ? "/assets/hero-light.webp" : "/vendor/optical-exposure-03.8/phase-01.webp";
  document.head.append(artwork);
`;

export default function SiteDocument({ home = false, children }: { home?: boolean; children: ReactNode }) {
  return <html lang="zh-CN" suppressHydrationWarning>
    <head>
      <link rel="preload" href="/fonts/alens-inter-1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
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
