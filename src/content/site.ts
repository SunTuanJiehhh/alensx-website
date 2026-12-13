import { sandboxCases } from "./sandbox-cases";

export const LOGIN_URL = "https://a-lens.com/login";
export const LEGAL_LINKS = [
  ['平台服务协议', '/legal/terms'],
  ['资料隐私声明', '/legal/privacy'],
  ['免责声明及隐私政策', '/legal/disclaimer'],
  ['电商卖家客户授权书', '/legal/authorization']
] as const;
export const CONTACT_FORM_URL = "https://ucnwnz2zh77a.feishu.cn/share/base/shrcnXb9EyYRnxtqNNKR1LPdN6d";

export type NavGroup = { title: string; pages: string[] };
export type NavMenu = { label: string; page: string; groups?: NavGroup[] };
type MenuEntry = { label: string; description: string; dim?: boolean };

export const NAVIGATION: NavMenu[] = [
  { label: '产品', page: 'products', groups: [
    { title: '在哪里用', pages: ['products/workspace', 'products/plugin', 'products/llm-plugin'] },
    { title: '提供什么', pages: ['products/visibility-report', 'products/conversion-report', 'products/probe', 'products/test-drive'] }
  ] },
  { label: '探索', page: 'resources', groups: [
    { title: '开始使用', pages: ['resources/getting-started', 'resources/glossary'] },
    { title: '发现', pages: ['resources/aeo', 'resources/ai-shopping', 'resources/geo-seo-aeo', 'resources/cases', 'resources/faq'] }
  ] },
  { label: '公司', page: 'about' },
  { label: '定价', page: 'pricing' }
];

export const MENU_ENTRIES: Record<string, MenuEntry> = {
  'products/workspace': { label: '工作台', description: '含 AI 助手小透、经营洞察、四象限与五层修复闭环' },
  'products/plugin': { label: '浏览器插件', description: '在商品页左侧问 Alexa、加竞品、读评论' },
  'products/llm-plugin': { label: '大模型插件', description: '在常用 AI Agent 里调用 AlensX 数据', dim: true },
  'products/visibility-report': { label: 'AI 可见性报告', description: 'T1/T2/T3 声量、缺席场景与五星评论实证' },
  'products/conversion-report': { label: '卖家转化报告', description: '按 GMV 上限排行动清单，核对竞品证据' },
  'products/probe': { label: '探测引擎', description: '动态轮换全新账号池，双盲实测与免授权快测' },
  'products/test-drive': { label: '沙盒（Test Drive）', description: '新品定规格、老品调价，市场与 AI 双重推演' },
  'resources/getting-started': { label: '入门指南', description: '从授权到第一份报告' },
  'resources/glossary': { label: '术语表', description: 'AEO、提及比例、话题集' },
  'resources/aeo': { label: '什么是 AEO', description: 'Alexa 怎么挑商品，为什么是现在' },
  'resources/ai-shopping': { label: 'AI 购物怎么运转', description: '一次提问背后的四步' },
  'resources/geo-seo-aeo': { label: 'GEO、SEO 与 AEO', description: '三种引擎，三套判断标准' },
  'resources/cases': { label: '案例', description: '从测到改的完整记录' },
  'resources/faq': { label: '常见问题', description: '授权、数据、计费与边界' }
};

export const PAGES = {
  'products': {
    kind: 'editorial', label: '产品概览',
    title: '一套洁净探针底座，覆盖 AEO 测量、诊断、修复与品类推演。',
    intro: '从单个 ASIN 的免授权快测，到整店 200+ 商品的日常修复闭环，再到新品上市与老品调价的品类沙盒。'
  },
  'products/workspace': {
    kind: 'editorial', label: '工作台', eyebrow: '工作台',
    title: '全店 AI 可见性、经营底盘与修复动作，收进同一个工作台。',
    intro: '把销量、库存、广告数据与 Alexa 探测结果放进同一张视图。内置探测引擎、两份决策报告与沙盒推演，找出最值得先修的商品，按五层闭环推进改动并留下复测记录。'
  },
  'products/plugin': {
    kind: 'editorial', label: '浏览器插件', eyebrow: '浏览器插件',
    title: '打开任意亚马逊商品页，左侧当场跑一轮 Alexa 实测。',
    intro: '用五条买家问法查推荐，把当前商品加入竞品池，逐条核对评论。左侧面板里的小透能接着工作台的对话回答问题。'
  },
  'products/llm-plugin': {
    kind: 'editorial', label: '大模型插件', eyebrow: '大模型插件', status: '即将上架',
    title: '在你常用的 AI Agent 里，直接调用 AlensX。',
    intro: '首个平台为 ChatGPT。插件上架后，写标题、改五点时就能调出真实提问、提及比例与报告结论。'
  },
  'products/probe': {
    kind: 'editorial', label: '探测引擎', eyebrow: '探测引擎',
    title: '用动态轮换的全新亚马逊账号池，还原 Alexa 的真实推荐。',
    intro: 'AlensX 探测引擎由成百上千个持续动态轮换的全新亚马逊账号构成，在零历史上下文干扰的状态下执行多轮双盲探测，把商品在 AI 购物助手里的真实曝光与转化位次量出来。'
  },
  'products/test-drive': {
    kind: 'editorial', label: '沙盒（Test Drive）', eyebrow: 'AlensX 品类级决策沙盒',
    title: '上新定规格，老品调价格，先在沙盒里跑完市场与 AI 双重推演。',
    intro: '结合真实货架数据与 Alexa 探测结果，在备货、改版或调价之前，摸清价格带、头部对手弱点与 AI 推荐逻辑。'
  },
  'products/visibility-report': {
    kind: 'editorial', label: 'AI 可见性报告', eyebrow: '经营洞察 → AI 可见性',
    title: '买家问 Alexa 时，你的商品排第几，还是根本不在场。',
    intro: '从提及率和声量份额，追到具体缺席的场景。找不到 Alexa 线索时，回到买家五星评论核对卖点。'
  },
  'products/conversion-report': {
    kind: 'editorial', label: '卖家转化报告', eyebrow: '经营洞察 → AI 诊断',
    title: '按可撬动的 GMV 上限，排好这一周先改哪一行。',
    intro: '把同台比较中的落后点拆到详情页、交易条件、产品和实物核查。每一项都能回看 Alexa 的判断与买家原话。'
  },
  ...Object.fromEntries(sandboxCases.map(item => [item.route, {
    kind: 'sandboxCase', label: item.title, title: item.title, intro: item.background
  }])),
  ...Object.fromEntries(LEGAL_LINKS.map(([title, url]) => [url.slice(1), {
    kind: 'legal', label: title, title, intro: 'AlensX ' + title
  }])),
  'products/mcp': { label: '大模型插件', redirect: 'products/llm-plugin', section: '' },
  'products/sandbox': { label: '沙盒', redirect: 'products/test-drive', section: '' },
  'resources': {
    kind: 'editorial', label: '资源中心',
    title: "从买家提问到商品诊断。",
    intro: "AEO 是什么、授权怎么走、报告怎么读、哪些事这套方法做不到。七个页面，读完你就能自己判断。"
  },
  'resources/getting-started': {
    kind: 'editorial', label: '入门指南',
    title: "先从一件商品开始。",
    intro: "输入 ASIN 免授权快测。接入店铺后可做深度诊断，也可预约品类沙盒。"
  },
  'resources/glossary': {
    kind: 'editorial', label: '术语表',
    title: "全站用到的词，一句话说清。",
    intro: "按主题排列，每个词一句话。报告、文章和销售对话里出现的术语都在这里。"
  },
  'resources/aeo': {
    kind: 'editorial', label: '什么是 AEO', eyebrow: '关于 AEO',
    title: "AEO：让 AI 推荐你的商品。",
    intro: "AEO 是 Agentic Engine Optimization，智能体引擎优化。买家把需求交给 AI 购物助手，助手给出两三件推荐——AEO 要做的，是让其中一件是你的商品。"
  },
  'resources/ai-shopping': {
    kind: 'editorial', label: 'AI 购物怎么运转', eyebrow: '关于 AI 购物',
    title: "一次提问，到两三件推荐。",
    intro: "买家说一句需求，助手读完候选商品，回两三件。中间这四步，决定了你的商品能不能被读到。"
  },
  'resources/geo-seo-aeo': {
    kind: 'editorial', label: 'GEO、SEO 与 AEO', eyebrow: '概念对照',
    title: "同一份内容，三种读法。",
    intro: "搜索结果页、生成式答案、智能体推荐，读的是同一份商品页，判断标准完全不同。分清这三件事，力气才知道该往哪里使。"
  },
  'resources/cases': {
    kind: 'editorial', label: '案例库',
    title: "从品类推演到单品诊断。",
    intro: "每一份记录都带样本量与边界。"
  },
  'resources/faq': {
    kind: 'editorial', label: '常见问题',
    title: "关于探测、授权与效果的常见问题。",
    intro: "概念、测量、授权、协作与边界。没找到答案的，直接问我们。"
  },
  'resources/cases/cooker': {
    kind: 'editorial', label: '案例 01 · 厨房电器',
    title: "同台比较 347 次，厨房电器赢了 44 次。",
    intro: "投放 15 个商品，10 个至少出现过一次。444 条回答里 303 条只有竞品，同台 347 次比较只赢 44 次。"
  },
  'resources/cases/storage': {
    kind: 'editorial', label: '案例 02 · 家居',
    title: "84 个商品，1 个被看见。",
    intro: "在售 98 个商品页面，投放 84 个，只有 1 个出现在 Alexa 的回答里。先确认在不在回答里，再谈改文案。"
  },
  'resources/cases/fan': {
    kind: 'editorial', label: '案例 03 · 家装电器',
    title: "标题说能装在户外，商品信息说只能装室内。",
    intro: "买家关心的词几乎都在页面上，整组问答里却只出现过一次。不是词不够，是两处说法互相打架。"
  },
  'resources/cases/gun': {
    kind: 'editorial', label: '案例 04 · 玩具',
    title: "卖得好，四个问题答不出来。",
    intro: "广告转化率高于同类，退货率低于同类。整组问答里它只出现过一次——买家最常追问的四个规格，页面上一条可核实的答案都没有。"
  },
  'resources/cases/hotpot': {
    kind: 'editorial', label: '案例 05 · 厨房电器',
    title: "广告在转化，300 条回答里只有 1 条提到它。",
    intro: "2.6 qt 电热锅，店铺主力款之一，广告还在稳定出单。300 条问答里 292 条只提竞品，唯一提到它的是一句泛词提问。"
  },
  'about': {
    kind: 'editorial', label: '关于我们', eyebrow: '公司',
    title: "简介",
    intro: "AlensX 由香港人工智能金融科技实验室（AIFT）研究团队研发，实验室孵化的初创公司 Tolo Analytics 负责商业化运营。我们把人工智能与大数据用在购物这件事上：让 AI 读懂一件商品，并有依据地推荐它。"
  },
  'pricing': {
    kind: 'editorial', label: '定价', eyebrow: 'AlensX',
    title: "定价",
    intro: "按店铺、站点和需要持续诊断的商品数选择月度套餐。"
  },
  'contact': {
    kind: 'editorial', label: '联系我们',
    title: "预约沙盒演示，或联系产品团队。",
    intro: "产品问题、Test Drive 预约、渠道合作、媒体采访，用同一个入口。"
  },
  'resources/method': { label: '研究方法', redirect: 'products', section: 'method' }
};

type Page = (typeof PAGES)[keyof typeof PAGES] | { kind: string; label: string; title: string; intro: string };

export function pageFor(path: string): Page | undefined {
  return Object.hasOwn(PAGES, path) ? PAGES[path as keyof typeof PAGES] : undefined;
}

export function hrefFor(page = "", section = "") {
  return "/" + page + (section ? "#" + encodeURIComponent(section) : "");
}

export function entryFor(path: string): MenuEntry {
  return MENU_ENTRIES[path] ?? { label: pageFor(path)?.label ?? path, description: "" };
}
