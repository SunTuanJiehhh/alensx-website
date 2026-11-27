export default function Home() {
  return (
    <main className="flex flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">AlensX</span>
        <a
          href="https://a-lens.com/login"
          className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-white/40"
        >
          登录产品
        </a>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-24">
        <p className="text-sm uppercase tracking-widest text-white/50">
          Agentic Engine Optimization
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          让 Alexa 推荐你的商品，把推荐转化为流量与订单
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-white/70">
          AlensX 围绕亚马逊 Alexa for Shopping 分析商品推荐表现：在哪些购买需求下出现、哪些场景缺席、AI
          如何描述你的商品，以及下一步该核查和优化什么。
        </p>
        <div className="flex gap-3 pt-2">
          <a
            href="#"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/85"
          >
            免费体验
          </a>
          <a
            href="#"
            className="rounded-full border border-white/20 px-6 py-3 text-sm transition hover:border-white/40"
          >
            了解 AEO
          </a>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-4 px-6 pb-24 sm:grid-cols-3">
        {[
          {
            title: "看见推荐表现",
            body: "持续向 Alexa 提出真实买家场景下的问题，观察你的商品在回答与推荐中的位置。",
          },
          {
            title: "定位缺席场景",
            body: "按人群、购物需求与提问方式拆解，找出商品没有出现的购买意图。",
          },
          {
            title: "明确优化方向",
            body: "基于逾 5 亿条评论与 3,000 万件商品的数据底盘，给出可核查的改进线索。",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 p-6"
          >
            <h3 className="mb-2 text-base font-medium">{item.title}</h3>
            <p className="text-sm leading-relaxed text-white/60">{item.body}</p>
          </div>
        ))}
      </section>

      <footer className="mt-auto border-t border-white/10 px-6 py-8 text-center text-xs text-white/40">
        © {new Date().getFullYear()} AlensX · AIFT
      </footer>
    </main>
  );
}
