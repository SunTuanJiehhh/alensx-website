import SiteLink from "@/components/SiteLink";
import TrialForm from "@/components/TrialForm";
import { createElement, type ReactNode } from "react";

function ShoppingStory({ children }: { children: ReactNode }) {
  return createElement("alens-shopping-story", null, children);
}

function LightArtworkFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", pointerEvents: "none" }}>
      <defs>
        <filter id="shopping-paper-orb" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix values="
            -.11 -.29 -.13 0 1    -.065 -.17 -.075 0 1    -.025 -.068 -.029 0 1    0 0 0 1 0" />
        </filter>
        <filter id="shopping-paper-dust" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 .34    0 0 0 0 .52    0 0 0 0 .70    0 0 0 1 0" />
        </filter>
      </defs>
    </svg>
  );
}

export default function ShoppingJourney() {
  return (
    <div className="journey" id="top">
      <LightArtworkFilters />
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
            <p className="hero-lead">让 Alexa 推荐你的商品，把推荐转化为流量与订单。<br />被推荐，才有流量；有流量，才有转化。</p>
            <div className="hero-actions">
              <a className="button primary" href="https://a-lens.com/login" target="_blank" rel="noopener">注册使用</a>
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
                <div className="n"><span className="market-value">10</span>%<sup>1</sup></div>
                <div className="k">GMV 增长，源自 5% Alexa 流量</div>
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
                <h2 id="shopping-title">搜索给的是选项，回答给的是结论</h2>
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
                <h2 className="h-1">不进结论，<span className="nw">就等于没被比较过。</span></h2>
                <p className="lead">
                  搜索引擎回你一页清单，买家自己翻、自己比。Alexa for Shopping 读完候选商品，只回两三件，并说清为什么。
                </p>
                <p className="body">
                  <strong>差在回答里。</strong>同一批提问，有些回答里只有对手，没有你。厨房电器案例：444 条回答里，303 条只有竞品。
                </p>
                <p className="body">
                  <strong>差在场景里。</strong>有些购买场景你完全缺席。家居案例：投放 84 个商品，只有 1 个出现在回答里；「搬家 · 新居」这组问题跑完，一次都没有它。
                </p>
                <p className="body">
                  <strong>所以先看清楚，再动手。</strong>别急着改文案，先确认自己在不在回答里，再决定补表达、补证据，还是先不动。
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
                    <div><b>±6.1</b><span>波动区间</span>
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
                    <div className="rp-row is-gap">
                      <span className="rp-k">搬家 · 新居</span>
                      <span className="rp-bar"><i style={{ width: "0%" }}></i></span>
                      <span className="rp-v">0/8</span>
                    </div>
                    <div className="rp-row">
                      <span className="rp-k">一人食</span>
                      <span className="rp-bar"><i style={{ width: "63%" }}></i></span>
                      <span className="rp-v">5/8</span>
                    </div>
                    <p className="rp-gap">「搬家 · 新居」8 个问题里一次都没有你的商品——买家用搬家场景提问时，完全看不到你。</p>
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
