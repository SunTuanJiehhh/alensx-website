import Image from "next/image";

export default function ResearchTeam() {
  return (
    <section className="home-section home-team" id="lab" aria-labelledby="lab-title">
      <div className="wrap">
        <div className="split">
          <div className="copy">
            <span className="aift-mark" role="img" aria-label="香港人工智能金融科技实验室（AIFT）"></span>
            <h2 id="lab-title">用人工智能和大数据，<span className="title-phrase">打开智能商业的未来。</span></h2>
            <p className="lead">
              人工智能金融科技实验室（AIFT）是香港 InnoHK 旗下的人工智能研发中心之一，
              由香港城市大学与哥伦比亚大学共同创立，清华大学随后加入研究合作。
            </p>
            <p className="body">
              AIFT 以机器学习、强化学习和大语言模型为核心技术，支持电商金融风控。
              在电商运营方面，AIFT 聚焦买家购物意图识别、AI 推荐监测与转化优化。
            </p>
          </div>
          <div className="shot">
            <Image unoptimized src="/assets/lab-team.jpg" alt="实验室研究团队" loading="lazy" width={1200} height={675} />
          </div>
        </div>
      </div>
    </section>
  );
}
