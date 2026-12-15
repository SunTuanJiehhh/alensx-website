import type { NextConfig } from "next";

// GitHub Pages 用的是纯静态托管：没有服务端，所以 headers / redirects 都不生效。
// 用 STATIC_EXPORT=1 触发静态导出，导出的产物直接推到 Pages 仓库。
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return [
            { source: "/index.html", destination: "/", permanent: true },
            { source: "/platform/index.html", destination: "/platform", permanent: true },
            { source: "/products", destination: "/products/workspace", permanent: true },
            { source: "/resources/method", destination: "/products/probe#method", permanent: true },
            { source: "/products/sandbox", destination: "/products/test-drive", permanent: true },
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
      }),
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
