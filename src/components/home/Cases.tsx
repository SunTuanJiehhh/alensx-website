import Image from "next/image";
import SiteLink from "@/components/SiteLink";

export default function Cases() {
  return (
    <section className="home-section home-cases" id="cases" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="head">
          <h2 id="cases-title">两个匿名案例，两个判断。</h2>
          <p className="lead">一个是进场了没赢，一个是根本没进场。样本量、边界都写在卡上，完整过程在案例页。</p>
          <SiteLink className="button secondary" href="/resources/cases">看全部案例</SiteLink>
        </div>
        <div className="cases">
          <SiteLink className="case" href="/resources/cases/cooker">
            <div className="case-thumb"><Image unoptimized src="/assets/case-cooker.svg?v=538ae7bbde#home-thumbnail" alt="厨房电器品类线稿" loading="lazy" width={520} height={400} />
            </div>
            <div className="case-body">
              <div className="case-meta">匿名案例 · 电火锅卖家 · 444 条回答</div>
              <div className="case-copy">
                <h3>被看见，<span className="nw">不等于被选中。</span></h3>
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
              <div className="case-meta">匿名案例 · 家居卖家 · 710 条回答</div>
              <div className="case-copy">
                <h3>84 个商品，1 个被看见。</h3>
                <p>在售 98 个商品页面，投放 84 个，只有 1 个出现在回答里。710 条回答里 4 条有它，405 条没有任何商品。</p>
              </div>
              <div className="case-kpi">
                <span className="case-num"><b>1</b><i>/</i><b>84</b></span> <span className="case-label">被看见 · 14 天曝光率 2.4%</span>
              </div>
            </div>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
