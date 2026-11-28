import SiteLink from "@/components/SiteLink";

export default function ProductEntries() {
  return (
    <section className="home-section home-entries" id="value" aria-labelledby="value-title">
      <div className="wrap">
        <div className="head">
          <h2 id="value-title">四个入口，<span className="title-phrase">同一套 AI 可见性。</span></h2>
          <p className="lead">看整店、查单品、写文案时核对、接进你的 Agent——四个入口，用的是同一套提问集和同一条判断标准。</p>
        </div>
        <div className="matrix matrix-4">
          <SiteLink className="mx" href="/products/workspace">
            <div className="mx-top">
              <h3 className="h-2">工作台</h3>
            </div>
            <p>整店 ASIN 放进一张矩阵：AI 可见性、提及比例、缺席场景排在一起，先修谁一目了然。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx" href="/products/workspace">
            <div className="mx-top">
              <h3 className="h-2">AI 助手</h3>
            </div>
            <p>问一句为什么缺席，它把提问原句、当时的回答、缺的那段描述一起摆出来，改哪句有据可依。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx" href="/products/plugin">
            <div className="mx-top">
              <h3 className="h-2">浏览器插件</h3>
            </div>
            <p>在任意商品页当场跑一轮真实提问，顺手把同屏竞品的提及情况一起看了。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx mx-upcoming" href="/products/mcp">
            <div className="mx-top">
              <h3 className="h-2">MCP</h3>
              <span className="soon">即将上线</span>
            </div>
            <p>把 AI 可见性接进你自己的 Agent，写标题、写五点时边写边核对。</p>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
