import SiteLink from "@/components/SiteLink";
import { LOGIN_URL } from "@/content/site";

export default function Reports() {
  return (
    <section className="home-section home-reports" id="reports" aria-labelledby="reports-title">
      <div className="wrap">
        <div className="head">
          <h2 id="reports-title">从看见差距，<span className="title-phrase">到改完验证。</span></h2>
          <p className="lead">三个阶段，对应三种交付物。每一步都有可核对的记录，改没改对，不用靠感觉。</p>
        </div>
        <div className="matrix matrix-3">
          <SiteLink className="mx" href="/products/visibility-report">
            <div className="mx-top">
              <h3 className="h-2">① 看见差距 · AI 可见性报告</h3>
            </div>
            <p>按人群与购买需求生成提问，量出提及比例、缺席场景和描述差距。</p>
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
              <h3 className="h-2">② 知道改哪 · 卖家转化报告</h3>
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
          <SiteLink className="mx" href="/products/workspace">
            <div className="mx-top">
              <h3 className="h-2">③ 改完验证 · 工作台</h3>
            </div>
            <p>同一套提问集复测前后两轮，整店商品进同一张矩阵：谁先改、改完有没有用，都在一处记录。</p>
            <ol className="report-excerpt report-steps">
              <li><strong>复测</strong><span>同一套提问集，改前改后各跑一轮</span></li>
              <li><strong>留痕</strong><span>谁改了哪个字段，记在同一处</span></li>
              <li><strong>对照</strong><span>整店商品进同一张矩阵，先动谁一目了然</span></li>
            </ol>
            <span className="go">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
          </SiteLink>
        </div>
        <div className="testdrive-card">
          <div className="testdrive-head">
            <h3>Test Drive · <span className="nw">上新之前先试驾</span></h3>
            <p>一个品类上新前的整轮验证：锁定一个品类跑一整轮，问题集、样本量与判断标准事先写清，跑完可复算。和上面的日常闭环并行，按需启动。</p>
            <SiteLink className="go" href="/products/test-drive">了解详情<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></SiteLink>
          </div>
          <ol className="report-steps testdrive-steps">
            <li><strong>界定范围</strong><span>品类、价格带、目标人群与竞品清单</span></li>
            <li><strong>生成提问</strong><span>按购买场景与人群组合生成提问集</span></li>
            <li><strong>跑一轮</strong><span>记录提到与否、排第几与原句描述</span></li>
            <li><strong>出结论</strong><span>给出提及比例与区间</span></li>
          </ol>
        </div>
        <div className="ax-buttons">
          <a className="button primary" href={LOGIN_URL} target="_blank" rel="noopener noreferrer">注册使用</a>
        </div>
      </div>
    </section>
  );
}
