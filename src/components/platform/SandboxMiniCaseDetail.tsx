import SiteLink from "../SiteLink";
import { sandboxCases, sandboxIndex } from "@/content/sandbox-cases";
import { CONTACT_FORM_URL } from "@/content/site";

export default function SandboxMiniCaseDetail({ path }: { path: string }) {
  const index = sandboxCases.findIndex(item => item.route === path);
  const item = sandboxCases[index];
  const previous = sandboxCases[index - 1], next = sandboxCases[index + 1];
  const maximum = index >= 3 ? 45 : Math.max(...item.bars.map(row => row[1]));
  return <article className="brief wrap">
    <div className="case-top">
      <nav aria-label="面包屑"><SiteLink href="/resources">探索</SiteLink> / <SiteLink href="/resources/cases">案例库</SiteLink> / <SiteLink href={sandboxIndex}>沙盒推演 · Hot Pot</SiteLink> / Case {item.number}</nav>
      <SiteLink href="/products/test-drive">所属产品 · AlensX 沙盒 (Test Drive) →</SiteLink>
    </div>
    <nav className="series" aria-label="电火锅沙盒连载">{sandboxCases.map(entry =>
      <SiteLink key={entry.slug} href={"/" + entry.route} aria-current={entry === item ? "page" : undefined}>{entry.number} {entry.topic}</SiteLink>)}</nav>
    <h1>{item.title}</h1><p className="ax-lead">{item.background}</p>
    <div className="brief-data"><figure><figcaption>{item.unit}</figcaption>
      {item.bars.map(([label, value]) => <div className="chart-row" key={label}>
        <span>{label}</span><i><b style={{ width: value / maximum * 100 + "%" }} /></i><strong>{value.toLocaleString("en-US")}</strong>
      </div>)}</figure><p>{item.reading}</p></div>
    <section className="case-decision"><h2>{item.decision}</h2><ol>{item.actions.map(action => <li key={action}>{action}</li>)}</ol></section>
    <p className="case-note">{item.note}</p>
    <nav className="brief-links" aria-label="继续阅读">
      {previous && <SiteLink href={"/" + previous.route}>← 上一篇 · {previous.topic}</SiteLink>}
      <SiteLink href={next ? "/" + next.route : "/resources/cases/hotpot"}>{next ? "下一篇 · " + next.topic : "延伸阅读 · 电热锅单品诊断"} →</SiteLink>
      <SiteLink href={sandboxIndex}>返回案例库</SiteLink>
      <a className="button primary compact" href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer">预约品类沙盒</a>
    </nav>
  </article>;
}
