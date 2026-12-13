import SiteLink from "@/components/SiteLink";
import TrialForm from "@/components/TrialForm";
import { createElement, type ReactNode } from "react";

function ShoppingStory({ children }: { children: ReactNode }) {
  return createElement("alens-shopping-story", null, children);
}

import { LOGIN_URL } from "@/content/site";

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
            <p className="hero-lead">面向亚马逊卖家的 AI 购物优化平台。用动态轮换的全新亚马逊账号池实测 <span style={{ whiteSpace: "nowrap" }}>Alexa 推荐结果</span>，找出商品落选的具体字段，把每一次改动变成可复测的增长。</p>
            <div className="hero-actions">
              <a className="button primary" href={LOGIN_URL} target="_blank" rel="noopener">开始使用</a>
              <SiteLink className="button secondary" href="/contact">预约沙盒演示</SiteLink>
            </div>
          </section>
          <div className="trial">
            <TrialForm hero />
          </div>
        </div>
      </div>
      <div className="shopping">
        <section className="market-entrance" id="market">
          <div className="market-intro wrap">
            <div className="stats">
              <div className="stat">
                <div className="n"><span className="market-value">10</span>%<sup>2</sup></div>
                <div className="k">5% Alexa 流量对应的 GMV 增长测算</div>
              </div>
              <div className="stat">
                <div className="n"><span className="market-value">4</span> 亿+<sup>1</sup></div>
                <div className="k">用过 Alexa 购物的买家</div>
              </div>
              <div className="stat">
                <div className="n"><span className="market-value">5</span> 亿+<sup>2</sup></div>
                <div className="k">条历史商品评论，用于建模</div>
              </div>
              <div className="stat">
                <div className="n"><span className="market-value">20</span> 年+<sup>2</sup></div>
                <div className="k">商品与评论数据的跨度</div>
              </div>
            </div>
            <div className="market-notes">
              <p><sup>1</sup> 亚马逊 2026 年第三季度财报<time dateTime="2026-10-29">（2026-10-29）</time></p>
              <p><sup>2</sup> AIFT 数据底座，5% 与 10% 为实验室测算口径</p>
            </div>
          </div>
        </section>
        <section className="home-section home-story" id="shopping" aria-labelledby="shopping-title">
          <div className="home-story-demo">
            <ShoppingStory>
              <div className="story-head">
                <h2 id="shopping-title">40 件同类商品，Alexa 只回 3 件。</h2>
                <div className="shopping-question">
                  <div className="querylabel">买家提问</div>
                  <p className="query">“刚搬进小户型，预算 200 美元，有哪些不用安装的厨房小家电？”</p>
                </div>
              </div>
              <p>40 件候选商品，3 件获推荐。你的商品未出现在本次推荐中</p>
              <small>重复提问时结果会在 ±6.1 个百分点内浮动；购物场景与推荐理由均为示意</small>
            </ShoppingStory>
          </div>
          <div className="wrap">
            <div className="split" id="visibility-preview">
              <div className="copy">
                <h2 className="h-1">买家开始直接问助手，而不是翻三页搜索结果。</h2>
                <p className="lead">当买家提出预算、户型和场景要求时，Alexa for Shopping / Rufus 会综合商品页与评论，直接给出两到三个推荐选项并附带理由。</p>
                <p className="body"><strong>回答缺席。</strong>厨房电器实测的 444 条回答里，303 条只出现了竞品。</p>
                <p className="body"><strong>场景断层。</strong>家居类目投放的 84 个在售商品，在「搬家 · 新居」提问组里 0 次出现。</p>
                <p className="body"><strong>归因到字段。</strong>AlensX 逐条记录助手原话，把落选原因定位到标题、五点、A+、图片或评论的具体缺口。</p>
                <SiteLink className="link-arrow" href="/resources/aeo">什么是 AEO<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></SiteLink>
              </div>
              <SiteLink className="market-report" href="/resources/cases/cooker">
                <h3>厨房电器 · 444 条真实回答</h3>
                {([["只有竞品", 303], ["没有出现商品", 97], ["提及卖家", 44]] as const).map(([label, count]) =>
                  <div key={label}>{label}<b>{count}</b><i style={{width: count / 444 * 100 + "%"}} /></div>)}
                <span>查看 2026 年 11 月实测案例 ↗</span>
              </SiteLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
