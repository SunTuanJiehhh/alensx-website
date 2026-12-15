import SiteLink from "@/components/SiteLink";

export default function ResearchMethods() {
  return (
    <section className="home-section home-research" id="research" aria-labelledby="research-title">
      <div className="wrap">
        <div className="head">
          <h2 id="research-title">为什么必须用洁净探针测 Alexa。</h2>
          <p className="lead">个人账号带着浏览与购买记忆，单次提问充满偶然性。AlensX 用持续动态轮换的全新亚马逊账号池和双盲对照实验，测出接近真实大盘的推荐分布。</p>
        </div>
        <svg className="research-symbols" width="0" height="0" aria-hidden="true" focusable="false">
          <symbol id="method-questions" viewBox="-4 -4 32 32">
            <path d="M6 4H3.5v16H6 M9.5 6.5h11 M9.5 12h8 M9.5 17.5h11"/>
          </symbol>
          <symbol id="method-repeat" viewBox="-4 -4 32 32">
            <path d="M6.5 4.5h11a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H9l-5.5 3v-13a3 3 0 0 1 3-3Z"/>
          </symbol>
          <symbol id="method-compare" viewBox="-4 -4 32 32">
            <path d="M3.5 5v5 M3.5 7.5h12 M15.5 5v5 M8.5 14v5 M8.5 16.5h12 M20.5 14v5"/>
          </symbol>
          <symbol id="method-data" viewBox="-4 -4 32 32">
            <path d="m12 4 9 5-9 5-9-5Z M3 14.5l9 5 9-5"/>
          </symbol>
        </svg>
        <div className="research-track" id="research-methods" role="region" aria-label="四项研究方法" tabIndex={0}>
          <article className="research-card">
            <div className="research-mark" aria-hidden="true">
              <svg className="method-icon"><use href="#method-data"/></svg>
              <span>1</span>
            </div>
            <h3>动态轮换的全新亚马逊账号池</h3>
            <p>全新亚马逊真实账号与 Alexa 互动，旧账号定期淘汰，持续补充新账号。每轮从零历史上下文开始，排除个人浏览记录造成的推荐偏移。</p>
          </article>
          <article className="research-card">
            <div className="research-mark" aria-hidden="true">
              <svg className="method-icon"><use href="#method-questions"/></svg>
              <span>2</span>
            </div>
            <h3>类双盲对照提问集</h3>
            <p>按品类、人群与购买意图锁定问题集，同时布设实验问题和安慰剂对照问题。分别记录被提到的次数（曝光）与同台胜出的次数（转化）。</p>
          </article>
          <article className="research-card">
            <div className="research-mark" aria-hidden="true">
              <svg className="method-icon"><use href="#method-repeat"/></svg>
              <span>3</span>
            </div>
            <h3>用区间估计推荐表现</h3>
            <p>AI 回答有波动。用置信区间表示测量的不确定性，例如某项指数估计在 [99, 101] 之间，随着复测积累样本，区间逐步收紧。</p>
          </article>
          <article className="research-card">
            <div className="research-mark" aria-hidden="true">
              <svg className="method-icon"><use href="#method-compare"/></svg>
              <span>4</span>
            </div>
            <h3>5 亿条评论与 20 年商品数据</h3>
            <p>覆盖美、加、德、英四个站点、3,000 万件商品与 5 亿条以上历史评论。归因时控制品类、价格带与季节影响，分辨差距来自哪里。</p>
          </article>
        </div>
        <div className="research-controls" hidden>
          <button type="button" aria-label="上一张研究方法卡片" aria-controls="research-methods">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
          </button>
          <button type="button" aria-label="下一张研究方法卡片" aria-controls="research-methods">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
          </button>
        </div>
        <SiteLink className="link-arrow" href="/products/probe">深入了解 AlensX 探测引擎 →</SiteLink>
      </div>
    </section>
  );
}
