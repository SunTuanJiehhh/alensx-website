import Image from "next/image";
import SiteLink from "@/components/SiteLink";
import { LOGIN_URL } from "@/content/site";
import { Arrow, ClosingPanel, FeatureList, HeadingPhrases, PageHero, SectionHead } from "./PageElements";

const featureIcons = {
  layers: "M12 3 21 8 12 13 3 8Z M3 12l9 5 9-5 M3 16l9 5 9-5",
  sort: "M3 6h10 M3 12h7 M3 18h4 M18 5v13 m-3-3 3 3 3-3",
  history: "M3 5v5h5 M3.4 10a8.8 8.8 0 1 1 .9 6.3 M12 7v5l3 2",
};

const matrixDots = [
  ['lead', 62, 33, 7], ['lead', 72, 38, 5], ['lead', 85, 32, 9],
  ['noise', 59, 82, 6], ['noise', 72, 84, 8], ['noise', 88, 79, 4],
  ['potential', 14, 31, 9], ['potential', 19, 33, 7], ['potential', 25, 32, 7], ['potential', 31, 33, 6],
  ['potential', 39, 32, 6], ['potential', 47, 33, 5],
  ['improve', 15, 77, 8], ['improve', 20, 78, 8], ['improve', 26, 78, 7], ['improve', 33, 77, 7],
  ['improve', 41, 78, 4], ['improve', 46, 77, 4]
];

function QuadrantMatrix({ diagnosis }) {
  return <figure className="ws-matrix">
    <div className="ws-matrix-wrap">
      <span className="ws-axis ws-axis-y" aria-hidden="true">声明准确性 / 证据强度</span>
      <div className="ws-scale ws-scale-y" aria-hidden="true"><span>高</span><span>低</span></div>
      <div className="ws-matrix-plot" role="img"
        aria-label="诊断矩阵：横轴为 AI 可见性，纵轴为声明准确性。四个象限分别是潜力商品、优势领跑、重点改善、高声量偏差。">
        {diagnosis.quadrants.map(([name, sub, key]) => <div key={key} className="ws-quadrant" data-q={key}>
          <b>{name}</b><span>{sub}</span></div>)}
        {matrixDots.map(([key, x, y, r]) => <i key={key + x} className="ws-dot" data-q={key}
          style={{ left: x + "%", top: y + "%", width: r * 2 + "px", height: r * 2 + "px" }} />)}
      </div>
      <div className="ws-scale ws-scale-x" aria-hidden="true"><span>低</span><span>高</span></div>
      <span className="ws-axis ws-axis-x" aria-hidden="true">AI 可见性 / 提及能力</span>
    </div>
    <figcaption>{diagnosis.note}</figcaption>
  </figure>;
}

export function WorkspacePage({ page }) {
  const { assistant, probe, preview, insight, diagnosis } = page;
  return <article className="ax-workspace">
    <PageHero page={page} />
    <div className="wrap ws-showcase"><figure className="ws-shot">
      <div className="ax-field product-media"><Image unoptimized loading="eager" src={"/assets/" + preview.image} alt={preview.alt} width={1600} height={900} /></div>
      <figcaption>{preview.caption}</figcaption>
    </figure></div>
    <section className="wrap ax-section ws-insight" id="insight">
      <SectionHead title={insight.title} description={insight.intro} />
      <ol className="ws-tabs">{insight.tabs.map(([name, description, report], i) => <li key={name}
        data-report={report ? "true" : undefined}>
        <small>0{i + 1}</small>
        <h3>{report ? <SiteLink href={"/products/" + report}>{name} <em>报告 ↗</em></SiteLink> : name}</h3>
        <p>{description}</p>
      </li>)}</ol>
      <p className="ws-insight-note"><SiteLink href="/products/test-drive">{insight.note} ↗</SiteLink></p>
    </section>
    <section className="wrap ax-section ws-group" id="grouping">
      <SectionHead title={diagnosis.title} description={diagnosis.intro} />
      <QuadrantMatrix diagnosis={diagnosis} />
      <ul className="ax-features">{page.groupCards.map(({ icon, title, description }) => <li key={title}>
        <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={featureIcons[icon]} /></svg>
        <h3>{title}</h3><p>{description}</p></li>)}</ul>
    </section>
    <section className="wrap ax-section ws-probe" id="probe">
      <SectionHead title={<SiteLink href="/products/probe">{probe.title} ↗</SiteLink>} description={probe.intro} /><FeatureList features={probe.items} />
    </section>
    <section className="wrap ax-section ws-assistant" id="assistant">
      <div><div className="ax-section-head"><h2><HeadingPhrases text={assistant.title} /></h2><p>{assistant.intro}</p></div>
        <FeatureList features={assistant.features} /></div>
      <figure className="ws-dialogue"><figcaption><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z" /></svg>AI 助手<small>对话示例</small></figcaption>
        <dl>{assistant.dialogue.map(([question, answer]) => <div key={question}>
          <dt><small>卖家</small>{question}</dt><dd><small>AI 助手</small>{answer}</dd></div>)}</dl>
        <p className="ws-note">{assistant.note}</p>
      </figure>
    </section>
    <section className="wrap ax-section ws-access"><SectionHead title="授权、数据与边界" /><FeatureList features={page.access} /></section>
    <ClosingPanel {...page.closing} />
  </article>;
}

export function PluginPage({ page }) {
  const shot = "/assets/plugin-preview.webp";
  return <article className="ax-plugin">
    <PageHero page={page} />
    <div className="wrap plg-showcase"><figure className="plg-preview">
      <div className="ax-field plg-field product-media"><Image unoptimized src={shot} width={1600} height={900} loading="eager" fetchPriority="high"
        alt="亚马逊商品页左侧的 AlensX 面板：一键用 5 条买家问法整体跑一轮。" /></div>
      <figcaption>插件面板 · 用一组买家问法跑一轮<a href={shot} target="_blank" rel="noopener" aria-label="在新标签页放大插件截图">查看大图 <Arrow /></a></figcaption>
    </figure></div>
    <section className="ax-section wrap plg-features"><div className="ax-section-head">
      <h2><HeadingPhrases text={page.heading} /></h2><p>{page.featureIntro}</p>
      <SiteLink className="ax-text-link" href="/products/plugin#installation">查看安装步骤 <span aria-hidden="true">↓</span></SiteLink>
    </div><dl>{page.features.map(([title, description, image]) =>
      <div key={title}><dt>{title}</dt><dd><p>{description}</p>
        <details name="plugin-shots"><summary>查看操作界面</summary>
          <Image unoptimized src={"/assets/" + image + ".webp"} width={1100} height={600} alt={title + "操作界面"} />
        </details></dd></div>)}</dl></section>
    <section className="ax-section wrap plg-install" id="installation">
      <SectionHead title={page.installation.title} description={page.installation.intro} />
      <FeatureList features={page.installation.steps} numbered />
    </section>
    <ClosingPanel {...page.closing} actions={[["获取插件", LOGIN_URL], ["联系我们", "contact"]]} />
  </article>;
}

export function McpPage({ page }) {
  const { eyebrow, title, intro } = page;
  return <article className="ax-mcp"><PageHero page={{ eyebrow, title, intro }} />
    <div className="wrap mcp-showcase"><div className="ax-field mcp-field product-media"><figure className="mcp-panel">
      <figcaption><strong>{page.label}</strong><span className="ui-logo" role="img" aria-label="AlensX" /></figcaption>
      <dl>{page.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </figure></div></div>
    <section className="wrap ax-section mcp-rationale"><SectionHead title={page.heading} description={page.rationale} /></section>
    <ClosingPanel {...page.closing} actions={[["了解工作台", "products/workspace"]]} />
  </article>;
}
