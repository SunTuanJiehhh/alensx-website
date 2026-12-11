import { CONTACT_FORM_URL } from "@/content/site";

export default function Signup() {
  return (
    <section className="home-section home-signup" id="start" aria-labelledby="start-title">
      <div className="wrap">
        <div className="cta-panel">
          <h2 id="start-title">为 AI 购物而建，今天就能用。</h2>
          <p>四亿买家已经在问 Alexa 买什么。</p>
          <div className="row">
            <a className="button primary" href="https://a-lens.com/login" target="_blank" rel="noopener">立即注册</a>
            <a className="button secondary" href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer">联系我们</a>
          </div>
        </div>
      </div>
    </section>
  );
}
