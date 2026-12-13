import { LOGIN_URL, CONTACT_FORM_URL } from "@/content/site";

export default function Signup() {
  return (
    <section className="home-section home-signup" id="start" aria-labelledby="start-title">
      <div className="wrap">
        <div className="cta-panel">
          <h2 id="start-title">先拿一个 ASIN 跑一轮，看看 Alexa 怎么介绍你。</h2>
          <p>免授权即可启动单品基础探针。接入店铺官方只读授权后，解锁全店四象限诊断、GMV 优先级报告与五层修复闭环。</p>
          <div className="row">
            <a className="button primary" href={LOGIN_URL} target="_blank" rel="noopener">开始使用</a>
            <a className="button secondary" href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer">预约沙盒演示</a>
          </div>
        </div>
      </div>
    </section>
  );
}
