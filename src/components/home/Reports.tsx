import Image from "next/image";
import SiteLink from "@/components/SiteLink";
import { capabilities } from "@/content/offerings";

export default function Reports() {
  return <section className="home-section home-reports" id="reports" aria-labelledby="reports-title">
    <div className="wrap">
      <div className="head">
        <h2 id="reports-title">在工作台内，跑完探测、报告、修复与沙盒推演。</h2>
        <p className="lead">AlensX 把探测引擎、AI 可见性报告、卖家转化报告、五层修复闭环与品类沙盒收进同一个后台。每周看报告、改商品，再用同一组问题复测。</p>
      </div>
      <div className="capabilities">{capabilities.map(([name, route, title, description]) =>
        <SiteLink href={"/products/" + route} key={route}>
          <span>{name} ↗</span><h3>{title}</h3><p>{description}</p>
        </SiteLink>)}</div>
      <SiteLink className="repair-preview" href="/products/workspace">
        <span>报告结论进入五层修复闭环，回到工作台持续验证 ↗</span>
        <Image src="/assets/repair.webp" alt="01 象限定位、02 Gap 诊断、03 修复方案、04 操作建议、05 执行验证" width={2120} height={400} unoptimized />
      </SiteLink>
    </div>
  </section>;
}
