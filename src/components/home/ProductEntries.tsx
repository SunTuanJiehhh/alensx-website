import SiteLink from "@/components/SiteLink";

export default function ProductEntries() {
  return (
    <section className="home-section home-entries" id="value" aria-labelledby="value-title">
      <div className="wrap">
        <div className="head">
          <h2 id="value-title">四个入口，<span className="title-phrase">一套智能内核。</span></h2>
          <p className="lead">工作台、浏览器插件、对话机器人与大模型插件——四个入口，用的是同一套提问集和同一条判断标准。</p>
        </div>
        <div className="matrix matrix-4">
          <SiteLink className="mx" href="/products/workspace">
            <div className="mx-top">
              <h3 className="h-2">工作台</h3>
            </div>
            <p>整店 ASIN 进同一张矩阵，按影响排出先修顺序；改完回原图复测，谁改了什么一目了然。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx" href="/products/workspace">
            <div className="mx-top">
              <h3 className="h-2">对话机器人</h3>
            </div>
            <p>问一句为什么缺席，它把提问原句、当时的回答、缺的那段描述摆在一起，直接告诉你该改哪句。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx" href="/products/plugin">
            <div className="mx-top">
              <h3 className="h-2">浏览器插件</h3>
            </div>
            <p>打开任意商品页跑一轮真实提问，自己的和竞品的提及并排看，差距当场出现。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx mx-upcoming" href="/products/llm-plugin">
            <div className="mx-top">
              <h3 className="h-2">大模型插件</h3>
              <span className="soon">即将上架</span>
            </div>
            <p>在常用的 AI Agent 里直接调用，边写标题边说：这句话能不能对上买家的提问。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
