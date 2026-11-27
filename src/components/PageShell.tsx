import type { PageMeta } from "@/content/site";

// 统一的二级页骨架：标题 → 副标题 → 内容区。
// 排版规则见 docs-二级页面排版规则V1.4.md（首屏三项共用中轴）。
// 最终版 HTML 到位后，各页正文在 children 中逐步替换。
export default function PageShell({
  meta,
  slug,
  children,
}: {
  meta: PageMeta;
  slug: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="page-main wrap">
      <header className="page-head">
        {meta.eyebrow && <p className="page-eyebrow">{meta.eyebrow}</p>}
        <h1>{meta.title}</h1>
        <p className="intro">{meta.intro}</p>
      </header>
      {children ?? (
        <div className="page-placeholder">
          <p>
            页面骨架已就位：<code>/{slug}</code>
          </p>
          <p>正文等待交接版定稿后迁移，组件与排版规则已按「二级页面排版规则 V1.4」预留。</p>
        </div>
      )}
    </article>
  );
}
