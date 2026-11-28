import SiteLink from "@/components/SiteLink";
import TrialForm from "@/components/TrialForm";
import { createElement, type ReactNode } from "react";

function ShoppingStory({ children }: { children: ReactNode }) {
  return createElement("alens-shopping-story", null, children);
}

export default function ShoppingJourney() {
  return (
    <div className="journey" id="top">
      <div className="art-stage" aria-hidden="true">
        <div className="art-origin">
        </div>
        <div className="hero-art">
          <div className="hero-image"></div>
        </div>
      </div>
      <div className="hero-scene">
        <div className="hero-foreground">
          <div data-header-space="" style={{ height: "var(--nav-height)" }} aria-hidden="true" />
          <section className="hero-copy" aria-labelledby="hero-title">
            <h1 id="hero-title" aria-label="争取 Alexa 推荐，获得 Alexa 流量，赢得 Alexa 转化。"><span className="hero-line is-current" aria-hidden="true"><span className="hero-word">争取 </span><span className="hero-alexa" lang="en">Alexa</span><span className="hero-word"> 推荐<span className="sr-only">，</span></span></span>
              <span className="hero-line" aria-hidden="true"><span className="hero-word">获得 </span><span className="hero-alexa" lang="en">Alexa</span><span className="hero-word"> 流量<span className="sr-only">，</span></span></span>
              <span className="hero-line" aria-hidden="true"><span className="hero-word">赢得 </span><span className="hero-alexa" lang="en">Alexa</span><span className="hero-word"> 转化<span className="sr-only">。</span></span></span>
            </h1>
            <p className="hero-lead">5% 的 Alexa 流量，10% 的 GMV 增长潜力。<br />被推荐，才有流量；有流量，才有转化。</p>
            <div className="hero-actions">
              <a className="button primary" href="https://a-lens.com/login" target="_blank" rel="noopener">试用 AlensX</a>
              <SiteLink className="button secondary" href="/pricing">查看套餐</SiteLink>
            </div>
          </section>
          <div className="trial">
            <TrialForm hero />
            <div className="trial-out" id="trialOut" role="status" aria-live="polite"></div>
          </div>
        </div>
      </div>
      <div className="shopping">
        <section className="market-entrance" id="market">
          <div className="market-intro wrap">
            <div className="stats">
              <div className="stat">
                <div className="n"><span className="market-value">4</span> 亿+</div>
                <div className="k">过去 12 个月用过 Alexa for Shopping 的买家</div>
              </div>
              <div className="stat">
                <div className="n"><span className="market-value">570</span>%</div>
                <div className="k">同期买家在 Alexa 上的交互量同比增长</div>
              </div>
              <div className="stat">
                <div className="n"><span className="market-value">5</span> 亿+</div>
                <div className="k">用于建模的历史商品评论</div>
              </div>
              <div className="stat">
                <div className="n"><span className="market-value">20</span> 年</div>
                <div className="k">商品与评论数据的时间跨度</div>
              </div>
            </div>
            <div className="market-notes">
              <p>Amazon 2026 年第三季度公告<time dateTime="2026-10-29">（2026-10-29）</time>：过去 12 个月，超过 4 亿客户用过 Alexa for Shopping，交互量同比增长 570%。</p>
              <p>评论与商品数据来自 AlensX 数据底座：5 亿条评论、3,000 万件商品、20 年跨度。</p>
            </div>
          </div>
        </section>
        <section className="home-section home-story" id="shopping" aria-labelledby="shopping-title">
          <div className="home-story-demo">
            <ShoppingStory>
              <div className="story-head">
                <h2 id="shopping-title">搜索给的是选项，回答给的是结论</h2>
                <div className="shopping-question">
                  <div className="querylabel">买家提问</div>
                  <p className="query">“刚搬进小户型，预算 200 美元，有哪些不用安装的厨房小家电？”</p>
                </div>
              </div>
              <p>40 件候选商品，3 件获推荐。你的商品未出现在本次推荐中</p>
              <small>购物场景与推荐理由均为示意</small>
            </ShoppingStory>
          </div>
          <div className="wrap">
            <div className="split" id="visibility-preview">
              <div className="copy">
                <h2 className="h-1">没被提到，就等于没上架。</h2>
                <p className="lead">
                  过去买家翻页比较，主图、评分、价格都有机会。现在第一轮由 AI 完成，它只判断一件事：
                  你页面上写的字，能不能回答买家那一句话。
                </p>
                <p className="body">
                  答得上，你进那两三件；答不上，价格再低也没进入比较。AI 可见性量的就是这件事：
                  在多少真实提问里被提到、排在第几、被怎么描述。它和排名一样，可以测，也可以改。
                </p>
                <SiteLink className="link-arrow" href="/resources/aeo">什么是 AEO<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></SiteLink>
              </div>
              <div>
                <div className="rp">
                  <div className="rp-top">
                    <span className="rp-brand" role="img" aria-label="AlensX"></span>
                    <span className="rp-title">AI 可见性报告</span>
                    <span className="rp-asin">B0B9F41M7X</span>
                  </div>
                  <div className="rp-metrics">
                    <div><b>44.2%</b><span>提及比例</span>
                    </div>
                    <div><b>11</b><span>覆盖场景</span>
                    </div>
                    <div><b>6</b><span>缺席场景</span>
                    </div>
                    <div><b>±6.1</b><span>区间宽度</span>
                    </div>
                  </div>
                  <div className="rp-body">
                    <div className="rp-head"><span className="rp-k">购买场景</span><span className="rp-v">提及 / 提问</span>
                    </div>
                    <div className="rp-row">
                      <span className="rp-k">送礼 · 节日</span>
                      <span className="rp-bar"><i style={{ width: "50%" }}></i></span>
                      <span className="rp-v">12/24</span>
                    </div>
                    <div className="rp-row">
                      <span className="rp-k">厨房小家电</span>
                      <span className="rp-bar"><i style={{ width: "75%" }}></i></span>
                      <span className="rp-v">9/12</span>
                    </div>
                    <div className="rp-row">
                      <span className="rp-k">搬家 · 新居</span>
                      <span className="rp-bar"><i style={{ width: "0%" }}></i></span>
                      <span className="rp-v">0/8</span>
                    </div>
                    <div className="rp-row">
                      <span className="rp-k">一人食</span>
                      <span className="rp-bar"><i style={{ width: "63%" }}></i></span>
                      <span className="rp-v">5/8</span>
                    </div>
                    <p className="rp-gap">「搬家 · 新居」8 个问题里一次没有被提到</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
