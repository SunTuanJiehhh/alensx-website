import Image from "next/image";
import SiteLink from "@/components/SiteLink";

export default function Cases() {
  return (
    <section className="home-section home-cases" id="cases" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="head">
          <h2 id="cases-title">从第一次提问，到改动上线。</h2>
          <p className="lead">每个案例都留了完整记录：提问集、改了什么、复测数字，也写清哪些结论不能从这里得出。</p>
          <SiteLink className="button secondary" href="/resources/cases">看全部案例</SiteLink>
        </div>
        <div className="cases">
          <SiteLink className="case" href="/resources/cases/cooker">
            <div className="case-thumb"><Image unoptimized src="/assets/case-cooker.svg?v=538ae7bbde#home-thumbnail" alt="电压力锅线稿" loading="lazy" width={520} height={400} />
            </div>
            <div className="case-body">
              <div className="case-meta">厨房电器 · 3 个 SKU · 96 个提问</div>
              <div className="case-copy">
                <h3>4.2 星的电压力锅，在「适合送人」的提问里从未出现</h3>
                <p>标题和五点全在讲容量与功能，没有一个字提到包装和送礼。补两条卖点，同一套提问集复测。</p>
              </div>
              <div className="case-kpi">
                <span className="case-num"><b>31%</b><i>→</i><b>44%</b></span> <span className="case-label">提及比例</span>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="case" href="/resources/cases/storage">
            <div className="case-thumb"><Image unoptimized src="/assets/case-storage.svg?v=f9684d66c1#home-thumbnail" alt="家居收纳箱线稿" loading="lazy" width={520} height={400} />
            </div>
            <div className="case-body">
              <div className="case-meta">家居收纳 · 2 个 SKU · 72 个提问</div>
              <div className="case-copy">
                <h3>「小户型」没写进页面，回答里也就没有它</h3>
                <p>搬家、换季场景稳定被提到，小户型、租房几乎不出现。只改了五点里的两行，加一张尺寸对比图。</p>
              </div>
              <div className="case-kpi">
                <span className="case-num"><b>0/8</b><i>→</i><b>5/8</b></span> <span className="case-label">小户型场景</span>
              </div>
            </div>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
