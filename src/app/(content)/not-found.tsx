import SiteLink from "@/components/SiteLink";

export default function NotFound() {
  return <main id="platform-main" tabIndex={-1}><div className="wrap ax-hero ax-hero-text"><div className="ax-hero-copy">
    <h1>页面不存在</h1><p className="ax-lead">从工作台或资源中心继续浏览。</p>
    <div className="ax-buttons"><SiteLink className="button primary compact" href="/products/workspace">工作台</SiteLink>
      <SiteLink className="button secondary compact" href="/resources">资源中心</SiteLink></div>
  </div></div></main>;
}
