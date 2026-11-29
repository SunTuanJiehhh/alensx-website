import SiteLink from "@/components/SiteLink";

export default function Reports() {
  return (
    <section className="home-section home-reports" id="reports" aria-labelledby="reports-title">
      <div className="wrap">
        <div className="head">
          <h2 id="reports-title">两份报告，一个沙盒，<span className="title-phrase">解决核心增长问题。</span></h2>
          <p className="lead">AI 里有没有你、买家为什么在最后一步犹豫、一个品类值不值得投。可以自己跑，也可以按品类交付。</p>
        </div>
        <div className="matrix matrix-3">
          <SiteLink className="mx" href="/products/visibility-report">
            <div className="mx-top">
              <h3 className="h-2">AI 可见性报告</h3>
            </div>
            <p>按人群和购买需求生成提问，量出被提到的比例、缺席的场景，以及助手的描述和页面内容差在哪。</p>
            <dl className="report-excerpt report-index">
              <div><dt>提及比例</dt><dd>全部提问里，商品被提到的占比。</dd></div>
              <div><dt>缺席的场景</dt><dd>哪些购买场景下完全没被提到。附提问原句，可以直接照着补内容。</dd></div>
              <div><dt>描述偏差</dt><dd>助手怎么介绍这件商品，和标题、五点、A+ 写的内容差在哪。</dd></div>
            </dl>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx" href="/products/conversion-report">
            <div className="mx-top">
              <h3 className="h-2">卖家转化报告</h3>
            </div>
            <p>把标题、五点、图片和评论放在一起比，找出买家在最后一步犹豫的原因，按影响排序。</p>
            <dl className="report-excerpt report-checks">
              <div><dt>买家在问什么</dt><dd>尺寸、材质、清洁、保修、安装。</dd></div>
              <div><dt>页面答了没有</dt><dd>哪些问题页面上有答案，哪些要翻评论区才找得到。</dd></div>
              <div><dt>先改哪里</dt><dd>按「问的人多、页面答得差」排序，给到字段的修改方向。</dd></div>
            </dl>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
          <SiteLink className="mx" href="/products/test-drive">
            <div className="mx-top">
              <h3 className="h-2">沙盒 Test Drive</h3>
            </div>
            <p>锁定一个品类跑一整轮。提问集、样本量、判断标准事先写清，跑完可以复算，适合上新或大促前先测一次。</p>
            <ol className="report-excerpt report-steps">
              <li><strong>界定范围</strong><span>品类、价格带、目标人群与竞品清单</span></li>
              <li><strong>生成提问</strong><span>按购买场景与人群组合生成提问集</span></li>
              <li><strong>跑一轮</strong><span>记录提到与否、排第几与原句描述</span></li>
              <li><strong>出结论</strong><span>给出提及比例与区间</span></li>
            </ol>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
