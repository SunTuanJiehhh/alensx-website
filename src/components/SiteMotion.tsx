"use client";

import { useEffect } from "react";

const scripts = new Map<string, Promise<void>>();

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
    async function boot() {
      await Promise.all([
        loadScript("/vendor/lenis-2.0.0-dev.5/lenis.min.js"),
        loadScript("/vendor/specular-input.js"),
      ]);
      if (!mounted) return;
      await Promise.all([loadScript("/motion/desktop-scroll.js"), loadScript("/motion/trial.js")]);
      if (!mounted || !home) return;
      await Promise.all([
        loadScript("/motion/shopping-story.js"),
        loadScript("/vendor/optical-exposure-03.8/alensx-optical-exposure.js"),
      ]);
      if (mounted) await loadScript("/motion/home.js");
    }
    boot().catch(error => {
      document.documentElement.removeAttribute("data-intro-pending");
      console.error(error);
    });
    return () => { mounted = false; };
  }, [home]);
  return null;
}
