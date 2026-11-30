"use client";

import { useEffect } from "react";

const scripts = new Map<string, Promise<void>>();

function preload(src: string) {
  if (document.querySelector(`link[rel="preload"][href="${src}"]`)) return;
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "script";
  link.href = src;
  document.head.append(link);
}

function loadScript(src: string) {
  const loaded = scripts.get(src);
  if (loaded) return loaded;
  const request = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => {
      scripts.delete(src);
      script.remove();
      reject(new Error("无法加载动效文件 " + src));
    };
    document.head.append(script);
  });
  scripts.set(src, request);
  return request;
}

export default function SiteMotion({ home }: { home: boolean }) {
  useEffect(() => {
    if (document.documentElement.dataset.previewTheme === "dark") {
      document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", "dark");
      document.querySelector('meta[name="theme-color"][media="(prefers-color-scheme: light)"]')?.setAttribute("media", "not all");
    }
    let mounted = true;

    const base = ["/vendor/lenis-2.0.0-dev.5/lenis.min.js", "/vendor/specular-input.js"];
    const motion = ["/motion/desktop-scroll.js", "/motion/trial.js?v=20261130b"];
    const homeOnly = [
      "/motion/shopping-story.js",
      "/vendor/optical-exposure-03.8/alensx-optical-exposure.js",
      "/motion/home.js",
    ].map(src => src + "?v=20261130b");

    // 先把所有脚本的下载并行发起，避免逐层串行下载（每条串行一次网络往返）。
    for (const src of [...base, ...motion, ...(home ? homeOnly : [])]) preload(src);

    async function boot() {
      await Promise.all(base.map(loadScript));
      if (!mounted) return;
      await Promise.all(motion.map(loadScript));
      if (!mounted || !home) return;
      await Promise.all(homeOnly.map(loadScript));
    }

    boot().catch(error => {
      document.documentElement.removeAttribute("data-intro-pending");
      console.error(error);
    });
    return () => { mounted = false; };
  }, [home]);
  return null;
}
