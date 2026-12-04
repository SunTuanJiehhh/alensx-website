const wins = [
  ['场景覆盖', '送礼季的提问里，出现你的商品', '节日、生日、送父母这类提问单独成组，跑一轮就知道你在不在。'],
  ['转化位置', '从「被提到」走到「排前面」', '位次分布告诉你：是没被提到，还是提到了没被选中。'],
  ['缺席诊断', '把缺席的场景找回来', '8 个问题 0 次提及的那一组，就是下一件该修的事。'],
  ['修复动作', '改对那一句话', '缺口落到字段：标题前 80 个字符、五点第一条、A+ 里的场景说明。'],
  ['竞品对照', '看清竞品多写了什么', '被提到最多的三件商品，按字段拆开对比。'],
  ['复测验证', '用同一把尺子再量一次', '问题集锁定，改动前后可比，改没改对一目了然。']
];

export default function WinCards() {
  return (
    <section className="home-section home-wins" id="wins" aria-labelledby="wins-title">
      <div className="wrap">
        <div className="head">
          <h2 id="wins-title">用了之后，<span className="title-phrase">你能拿到什么。</span></h2>
          <p className="lead">六个具体的结果，每一个都能在报告或工作台里对上一条记录。</p>
        </div>
        <div className="win-grid">
          {wins.map(([tag, title, description]) => <div className="win-card" key={title}>
            <span className="win-tag">{tag}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>)}
        </div>
      </div>
    </section>
  );
}
