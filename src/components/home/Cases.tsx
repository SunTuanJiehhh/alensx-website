import Image from "next/image";
import SiteLink from "@/components/SiteLink";

export default function Cases() {
  return (
    <section className="home-section home-cases" id="cases" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="head">
          <h2 id="cases-title">真实品类与店铺的实测案例。</h2>
          <p className="lead">每份案例都保留完整样本量、数据口径与结论边界，覆盖老品诊断与新品沙盒推演。</p>
          <SiteLink className="button secondary" href="/resources/cases">看全部案例</SiteLink>
        </div>
        <div className="cases">
          <SiteLink className="case" href="/resources/cases/cooker">
            <div className="case-thumb"><Image unoptimized src="/assets/case-cooker.svg?v=538ae7bbde#home-thumbnail" alt="厨房电器品类线稿" loading="lazy" width={520} height={400} />
            </div>
            <div className="case-body">
              <div className="case-meta">案例 01 · 厨房电器 · 444 条回答</div>
              <div className="case-copy">
                <h3>同台 347 次，只赢 44 次。</h3>
                <p>444 条回答里，303 条只有竞品；同台 347 次比较只赢 44 次。93 个比较点里，只有 2 个是改文案能解决的。</p>
              </div>
              <div className="case-kpi">
                <span className="case-num"><b>44</b><i>/</i><b>347</b></span> <span className="case-label">同台比较胜出 · 单次抓取</span>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="case" href="/resources/cases/storage">
            <div className="case-thumb"><Image unoptimized src="/assets/case-storage.svg?v=f9684d66c1#home-thumbnail" alt="家居品类线稿" loading="lazy" width={520} height={400} />
            </div>
            <div className="case-body">
              <div className="case-meta">案例 02 · 家居 · 710 条回答</div>
              <div className="case-copy">
                <h3>84 个商品，1 个被看见。</h3>
                <p>在售 98 个商品页面，投放 84 个，只有 1 个出现在回答里。「搬家 · 新居」提问组里出现 0 次。</p>
              </div>
              <div className="case-kpi">
                <span className="case-num"><b>1</b><i>/</i><b>84</b></span> <span className="case-label">被看见 · 14 天曝光率 2.4%</span>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="case" href="/resources/cases?type=sandbox#sandbox-cases">
            <div className="case-thumb"><Image unoptimized src="/assets/case-hotpot.svg#home-thumbnail" alt="电火锅" width={520} height={400} /></div>
            <div className="case-body">
              <div className="case-meta">电火锅新品 6 问 · 沙盒专题</div>
              <div className="case-copy"><h3>新品首发，选 2L 还是 6L？</h3>
                <p>Cullinsss 上市前用沙盒拆完 6 个问题。6L 双区锅增长仅 5%，有的货架热卖品牌在 AI 回答里近乎隐身。</p>
              </div>
              <div className="case-kpi"><span className="case-num"><b>6</b></span><span className="case-label">个品类决策案例</span></div>
            </div>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
