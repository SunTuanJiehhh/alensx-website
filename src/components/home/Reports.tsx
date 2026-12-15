import SiteLink from "@/components/SiteLink";
import { capabilities } from "@/content/offerings";

export default function Reports() {
  return <section className="home-section home-reports" id="reports" aria-labelledby="reports-title">
    <div className="wrap">
      <div className="head">
        <h2 id="reports-title">在工作台内，跑完探测、报告、修复与沙盒推演。</h2>
        <p className="lead">在 AlensX 工作台发起探测、查看两份报告，按五层修复闭环修改商品，再用同一组问题复测。新品立项或老品调价，可预约品类沙盒推演。</p>
      </div>
      <div className="capabilities">{capabilities.map(([name, route, title, description]) =>
        <SiteLink href={"/products/" + route} key={route}>
          <span>{name} ↗</span><h3>{title}</h3><p>{description}</p>
        </SiteLink>)}</div>
    </div>
  </section>;
}
