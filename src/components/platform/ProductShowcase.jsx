import Image from "next/image";
import SiteLink from "../SiteLink";
import { ReportField } from "./PageElements";
import { sandboxCases } from "@/content/sandbox-cases";

function Preview({ path, sections }) {
  if (path === "products/visibility-report") {
    const [, breakdown] = sections;
    const total = breakdown.items.reduce((sum, item) => sum + item.value, 0);
    return <ReportField title="AI 可见性报告" report={{
      asin: "107 ASIN",
      metrics: sections[0].items.map(([value, label]) => [value, label.split(" · ")[0]]),
      dimension: "回答分布", unit: "回答 / 总数",
      scenes: breakdown.items.map(item => [item.label, item.value, total]),
      note: "891 条回答里只有竞品出现。"
    }} />;
  }

  if (path === "products/probe") {
    return <div className="ax-field product-media product-stage">
      <figure className="preview-panel probe-panel">
        <figcaption><span className="ui-logo" role="img" aria-label="AlensX" />探测引擎</figcaption>
        <Image src="/assets/probe.webp" width={2250} height={670} unoptimized loading="eager" alt="探测任务控制台，手动探测与自动探测" />
      </figure>
    </div>;
  }

  const sandbox = path === "products/test-drive";
  const prices = sandboxCases.find(item => item.slug === "price-band");
  const rows = sandbox ? prices.bars : sections[0].items;
  const max = Math.max(...rows.map(row => row[1]));
  return <div className="ax-field product-media product-stage">
    <figure className="preview-panel">
      <figcaption><span className="ui-logo" role="img" aria-label="AlensX" />
        {sandbox ? "品类沙盒 · 电火锅" : "卖家转化报告"}
        <small>{sandbox ? "价格带对比" : "GMV 上限"}</small>
      </figcaption>
      <div className="preview-rows">{rows.map(([label, amount, count]) =>
        <div className="chart-row" key={label}>
          <span>{label}{count && <small>{count} ASIN</small>}</span>
          <i><b style={{width: amount / max * 100 + "%"}} /></i><strong>${amount.toLocaleString("en-US")}</strong>
        </div>)}
      </div>
      <p>{sandbox ? prices.summary : "涉及商品可能重叠，各项金额不可相加。"}</p>
    </figure>
  </div>;
}

export function ProductShowcase({ path, sections }) {
  return <div className="wrap product-showcase">
    <Preview path={path} sections={sections} />
    <SiteLink className="workspace-caption" href="/products/workspace">
      {path === "products/test-drive" ? "品类沙盒 · 预约体验，后续集成至工作台" :
        path === "products/probe" ? "探测引擎 · 在 AlensX 工作台内直接发起与使用" :
        "在 AlensX 工作台内直接发起与使用"} ↗
    </SiteLink>
  </div>;
}

export function ReportLinks({ path }) {
  const visibility = path === "products/visibility-report";
  return <p className="wrap report-related">
    <SiteLink href="/products/workspace">工作台</SiteLink>会把诊断结果纳入五层修复闭环。
    {visibility
      ? <>在<SiteLink href="/products/conversion-report">卖家转化报告</SiteLink>查看同台胜负，再用<SiteLink href="/products/probe">探测引擎</SiteLink>复测。</>
      : <>回到<SiteLink href="/products/visibility-report">AI 可见性报告</SiteLink>，核对进入推荐名单的频次。</>}
  </p>;
}
