import SiteLink from "@/components/SiteLink";

import { entries } from "@/content/offerings";

export default function ProductEntries() {
  return (
    <section className="home-section home-entries" id="value" aria-labelledby="value-title">
      <div className="wrap">
        <div className="head">
          <h2 id="value-title">四个入口，<span className="title-phrase">一套智能内核。</span></h2>
          <p className="lead">工作台承载完整的经营洞察、探测、报告、沙盒与五层闭环。AI 助手小透、浏览器插件与大模型插件，让你在写文案、看竞品、复盘数据时直接调用同一套数据。</p>
        </div>
        <div className="matrix matrix-4">
          {entries.map(([name, route, description]) =>
            <SiteLink className="mx" key={route} href={"/products/" + route}>
              <div className="mx-top"><h3 className="h-2">{name}</h3>
                {route === "llm-plugin" && <span className="soon">即将上架</span>}
              </div>
              <p>{description}</p><span className="go">了解详情 ↗</span>
            </SiteLink>)}
        </div>
      </div>
    </section>
  );
}
