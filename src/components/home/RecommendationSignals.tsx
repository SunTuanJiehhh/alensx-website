import Image from "next/image";

export default function RecommendationSignals() {
  return (
    <section className="home-section home-signals" id="signals" aria-labelledby="signals-title">
      <div className="signals-panel">
        <div className="head">
          <span className="signals-label" lang="en">Recommendation Signals</span>
          <h2 id="signals-title">同一个价位，<span className="title-phrase">为什么被推荐的是它</span></h2>
          <p className="lead">同品类、同价格带，有的商品每次都在，有的从来没出现。差距通常落在三个地方，我们逐项拆开算。</p>
        </div>
        <div className="signal-grid">
          <article>
            <Image unoptimized className="signal-icon" src="/assets/signals/keywords.svg?v=aacda43dd0" alt="" width="165" height="165" />
            <div className="signal-card-head">
              <span className="signal-number" aria-hidden="true">01</span>
              <h3>哪些字在起作用</h3>
            </div>
            <p>把标题、五点、A+、图片和评论逐项拆开，看哪些描述与被提到相关、各占多少分量。先算出改哪一句最有用，再动手。</p>
          </article>
          <article>
            <Image unoptimized className="signal-icon" src="/assets/signals/fields.svg?v=f41493fd51" alt="" width="165" height="165" />
            <div className="signal-card-head">
              <span className="signal-number" aria-hidden="true">02</span>
              <h3>对手强在哪一行</h3>
            </div>
            <p>同一组提问下横向比：被提到最多的商品，哪些字段写得更清楚，你在哪一句落后。差距落到字段，不是一句「竞品更强」。</p>
          </article>
          <article>
            <Image unoptimized className="signal-icon" src="/assets/signals/scenarios.svg?v=83e82730d5" alt="" width="165" height="165" />
            <div className="signal-card-head">
              <span className="signal-number" aria-hidden="true">03</span>
              <h3>哪些需求还没接住</h3>
            </div>
            <p>把提问按购买场景拆开，看送礼、搬家、一人食这些需求下有没有你。缺席的场景通常最容易补，也最直接带来转化。</p>
          </article>
        </div>
      </div>
    </section>
  );
}
