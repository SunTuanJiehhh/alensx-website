export default function ResearchMethods() {
  return (
    <section className="home-section home-research" id="research" aria-labelledby="research-title">
      <div className="wrap">
        <div className="head">
          <h2 id="research-title"><span className="title-phrase">推荐不是猜的，</span><span className="title-phrase">是算出来的。</span></h2>
          <p className="lead">不猜 Alexa 的算法，只按真实买家的问法一遍遍去问：谁被提到、排在第几、被怎么描述，全部记下来。问得足够多，随机就收敛成可以比较的数字。同一套提问集、同一个口径，改动前后都对得上。</p>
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
              <svg className="method-icon"><use href="#method-questions"/></svg>
              <span>1</span>
            </div>
            <h3>提问集怎么来</h3>
            <p>按品类、人群与购买场景分层生成提问，显性条件和隐含偏好都覆盖。提问集在开跑前锁定，改动前后用同一套复测。</p>
          </article>
          <article className="research-card">
            <div className="research-mark" aria-hidden="true">
              <svg className="method-icon"><use href="#method-repeat"/></svg>
              <span>2</span>
            </div>
            <h3>怎么问</h3>
            <p>同一问题多轮重复提问，记录有没有被提到、排在第几、助手原句怎么描述。重复次数够多，随机波动才能被估出来。</p>
          </article>
          <article className="research-card">
            <div className="research-mark" aria-hidden="true">
              <svg className="method-icon"><use href="#method-compare"/></svg>
              <span>3</span>
            </div>
            <h3>怎么算</h3>
            <p>样本不够时给区间，不给单点。先控制品类、价格带和季节，再用差分对比，判断某个改动到底带来了什么。</p>
          </article>
          <article className="research-card">
            <div className="research-mark" aria-hidden="true">
              <svg className="method-icon"><use href="#method-data"/></svg>
              <span>4</span>
            </div>
            <h3>底层数据</h3>
            <p>5 亿条评论、3,000 万件商品，覆盖美国、加拿大、德国、英国四个站点，时间跨度 20 年。只读，不改你的商品和广告。</p>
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
      </div>
    </section>
  );
}
