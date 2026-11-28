export default function ResearchLoop() {
  return (
    <section className="home-section home-loop" id="loop" aria-labelledby="loop-title">
      <div className="wrap">
        <div className="head">
          <h2 id="loop-title"><span className="title-phrase">把 AI 可见性</span><span className="title-phrase">做成一条流水线。</span></h2>
          <p className="lead">从量清现状到改完复测，四个环节接成一条线。每一步都留下可核对的数字；转化不是一次调出来的，是一轮轮改动叠出来的。</p>
        </div>
        <ol className="loop-steps">
          <li>
            <span className="loop-num">01</span>
            <h3>看见</h3>
            <p>在哪些提问里出现、排第几、助手用哪句话介绍你。提及比例、前三占比、场景覆盖，一次量清。</p>
          </li>
          <li>
            <span className="loop-num">02</span>
            <h3>诊断</h3>
            <p>哪些场景缺席，差距落在标题、五点、A+ 还是评论。整店 ASIN 放进同一张矩阵，先修谁一目了然。</p>
          </li>
          <li>
            <span className="loop-num">03</span>
            <h3>修复</h3>
            <p>按影响排序的改动清单，具体到字段和方向。谁负责哪个 ASIN，在矩阵里直接分派。</p>
          </li>
          <li>
            <span className="loop-num">04</span>
            <h3>验证</h3>
            <p>同一套提问集复测，区间收窄才算数。改得对不对，看前后两次数字，不看感觉。</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
