import Image from "next/image";
import SiteLink from "../SiteLink";
import { sandboxCases, sandboxIndex } from "@/content/sandbox-cases";

export default function SandboxMiniCaseOverview({ library = false }) {
  return <section className="sandbox-overview" id="sandbox-cases">
    <div className="case-top"><h2>电火锅上新前的 6 个决策</h2>
      {library && <SiteLink href="/products/test-drive">了解 AlensX 沙盒 →</SiteLink>}
    </div>
    <p>Cullinsss 有 15 个 ASIN，近 12 个月（TTM）销售额 $81.9k，份额 0.394%。计划以 $45.99 推出 2.6 Qt 电火锅，带蒸屉、蜂窝不粘内胆与 350/800W 双档功率。</p>
    <p>同期类目销售额 $20.8M，增长 15.3%。$30–40 价格带贡献 41.4% 销售额，头部品牌 DEZIN 占 29.7%。</p>
    <ol className="case-process">{["市场","价格带","竞品","上新","AI 可见度","Listing","复测"].map(step => <li key={step}>{step}</li>)}</ol>
    <div className="mini-grid">{sandboxCases.map(item => <SiteLink className="ed-case-link" key={item.route} href={"/" + item.route}>
      <div className="ed-case-cover"><Image src={"/assets/sandbox-" + item.slug + ".svg"} alt={"电火锅 · " + item.topic} width={520} height={400} unoptimized /></div>
      <small>Case {item.number} · {item.topic}</small><h3>{item.title}</h3><span className="ed-entry-action">{item.summary} ↗</span>
    </SiteLink>)}</div>
    {!library && <SiteLink className="ax-text-link" href={sandboxIndex}>在案例库查看全部沙盒案例 →</SiteLink>}
  </section>;
}
