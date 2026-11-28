import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/platform/index.html", destination: "/platform", permanent: true },
      { source: "/guide", destination: "/guide/index.html", permanent: false },
      { source: "/resources/method", destination: "/products#method", permanent: true },
      { source: "/products/mcp", destination: "/products/llm-plugin", permanent: true },
    ];
  },
  async headers() {
    // 这些目录下的文件名不带内容哈希，改版后文件名不变。
    // 因此只做“可缓存但要回源校验”，避免用户长期拿到旧文件。
    const revalidate = [
      { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
    ];
    return [
      { source: "/assets/:path*", headers: revalidate },
      { source: "/fonts/:path*", headers: revalidate },
      { source: "/vendor/:path*", headers: revalidate },
      { source: "/motion/:path*", headers: revalidate },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
