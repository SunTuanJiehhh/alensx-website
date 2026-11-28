import Image from "next/image";
import SiteLink from "@/components/SiteLink";

export default function ResearchTeam() {
  return (
    <section className="home-section home-team" id="lab" aria-labelledby="lab-title">
      <div className="wrap">
        <div className="split">
          <div className="copy">
            <span className="aift-mark" role="img" aria-label="香港人工智能金融科技实验室（AIFT）"></span>
            <h2 id="lab-title">结论背后，<span className="title-phrase">是一支研究团队。</span></h2>
            <p className="eyebrow">源自 AIFT 研究团队</p>
            <p className="lead">
              AlensX 源自香港人工智能金融科技实验室（AIFT）研究团队。实验室集科研、培养人才和商业转化三大任务于一身，
              由香港城市大学和美国哥伦比亚大学联合创办，近期加入清华大学；AIFT 亦是香港政府 InnoHK 创新香港研发平台唯一的金融科技公司。
            </p>
            <p className="body">
              团队在这里做优化、随机建模、图学习和自然语言处理。
              5 亿条评论、3,000 万件商品、20 年历史数据，是这套方法敢给区间、也能复算的底气。
            </p>
            <div className="unis">
              <span className="plate"><Image unoptimized src="/assets/uni-cityu.png" alt="香港城市大学" width={276} height={68} /></span>
              <span className="plate"><Image unoptimized src="/assets/uni-columbia.png" alt="Columbia University" width={332} height={68} /></span>
              <span className="plate"><Image unoptimized src="/assets/uni-tsinghua.png" alt="清华大学" width={220} height={68} /></span>
            </div>
          </div>
          <div className="shot">
            <Image unoptimized src="/assets/lab-team.jpg" alt="实验室研究团队" loading="lazy" width={1200} height={675} />
          </div>
        </div>
        <div className="divider">
        </div>
        <div className="stats">
          <div className="stat">
            <div className="n">22</div>
            <div className="k">在研科研项目</div>
          </div>
          <div className="stat">
            <div className="n">55</div>
            <div className="k">研究员与工程师</div>
          </div>
          <div className="stat">
            <div className="n">259</div>
            <div className="k">已发表论文</div>
          </div>
          <div className="stat">
            <div className="n">17</div>
            <div className="k">已授权专利</div>
          </div>
        </div>
        <div className="row">
          <SiteLink className="button secondary" href="/about">了解实验室与团队<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></SiteLink>
        </div>
      </div>
    </section>
  );
}
