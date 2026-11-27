// 站点内容注册表 —— 结构对齐官网交接版 MAX.html（2026-11-25）的 window.AlensContent。
// 最终版 HTML 到位后，优先替换本文件的数据，页面组件通常不用动。

export const LOGIN_URL = "https://a-lens.com/login";

export type MenuEntry = {
  slug: string; // 路由路径，如 "products/workspace"
  label: string;
  description: string;
  dim?: boolean;
};

export const MENU_ENTRIES: Record<string, Omit<MenuEntry, "slug">> = {
  "products/workspace": { label: "工作台", description: "含 AI 助手，批量分析与改动跟踪" },
  "products/plugin": { label: "浏览器插件", description: "在商品页直接看 AI 推荐表现" },
  "products/mcp": { label: "MCP", description: "在对话客户端里直接调用，即将上线", dim: true },
  "products/visibility-report": { label: "AI 可见性报告", description: "买家提问下的提及与缺席" },
  "products/conversion-report": { label: "卖家转化报告", description: "商品页与评论里的转化障碍" },
  "products/test-drive": { label: "Test Drive", description: "一个品类的整轮试驾，结论可复算" },
  "resources/getting-started": { label: "入门指南", description: "从授权到第一份报告" },
  "resources/glossary": { label: "术语表", description: "AEO、提及比例、话题集" },
  "resources/aeo": { label: "什么是 AEO", description: "Alexa 怎么挑商品，为什么是现在" },
  "resources/ai-shopping": { label: "AI 购物怎么运转", description: "一次提问背后的四步" },
  "resources/geo-seo-aeo": { label: "GEO、SEO 与 AEO", description: "三种引擎，三套判断标准" },
  "resources/cases": { label: "案例", description: "两个品类的完整过程" },
  "resources/faq": { label: "常见问题", description: "授权、数据、计费与边界" },
  "resources/method": { label: "方法论", description: "提问集、判断标准与复测" },
};

export type NavGroup = { title: string; pages: string[] };
export type NavMenu = { label: string; page: string; groups?: NavGroup[] };

export const NAVIGATION: NavMenu[] = [
  {
    label: "产品",
    page: "products",
    groups: [
      { title: "在哪里用", pages: ["products/workspace", "products/plugin", "products/mcp"] },
      {
        title: "提供什么",
        pages: ["products/visibility-report", "products/conversion-report", "products/test-drive"],
      },
    ],
  },
  {
    label: "探索",
    page: "resources",
    groups: [
      { title: "开始使用", pages: ["resources/getting-started", "resources/glossary"] },
      {
        title: "发现",
        pages: ["resources/aeo", "resources/ai-shopping", "resources/geo-seo-aeo", "resources/cases", "resources/faq"],
      },
    ],
  },
  { label: "公司", page: "about" },
  { label: "定价", page: "pricing" },
];

export const FOOTER_GROUPS: { title: string; pages: string[] }[] = [
  {
    title: "产品",
    pages: ["products", "products/workspace", "products/plugin", "products/visibility-report", "products/conversion-report"],
  },
  {
    title: "研究与资源",
    pages: [
      "resources",
      "resources/method",
      "resources/ai-shopping",
      "resources/geo-seo-aeo",
      "resources/cases",
      "resources/getting-started",
      "resources/faq",
    ],
  },
  { title: "关于与联系", pages: ["about", "pricing", "products/test-drive", "contact"] },
];

export type PageMeta = {
  label: string;
  eyebrow?: string;
  title: string;
  intro: string;
};

// 主页面元数据 —— 取自交接版内容；最终版到位后整体替换。
export const PAGES: Record<string, PageMeta> = {
  products: {
    label: "产品概览",
    title: "把 AEO 放进每天的运营里。",
    intro:
      "每天要查的，用工作台、插件或 MCP；要拿去汇报的，用两份报告或 Test Drive。底层是同一套提问集、判断标准与数据。",
  },
  "products/workspace": {
    label: "工作台",
    eyebrow: "工作台",
    title: "把 AI 可见性，交给整个团队。",
    intro: "整店商品进同一张表，按子账号分工：谁先修、差在哪个字段、改完有没有用，都在同一处记录。",
  },
  "products/plugin": {
    label: "浏览器插件",
    eyebrow: "浏览器插件",
    title: "打开商品页，结果就在右边。",
    intro: "在商品页直接查看该商品的 AI 推荐表现，不用切换工作台。",
  },
  "products/mcp": {
    label: "MCP",
    eyebrow: "MCP",
    title: "在对话客户端里直接调用。",
    intro: "接入规划中，开放范围与时间以产研公布为准。",
  },
  "products/visibility-report": {
    label: "AI 可见性报告",
    eyebrow: "AI 可见性报告",
    title: "买家提问下的提及与缺席。",
    intro: "看清商品在哪些购买需求下出现、哪些场景缺席，以及下一步该核查什么。",
  },
  "products/conversion-report": {
    label: "卖家转化报告",
    eyebrow: "卖家转化报告",
    title: "商品页与评论里的转化障碍。",
    intro: "从商品页文案与买家评论中定位影响转化的具体问题。",
  },
  "products/test-drive": {
    label: "Test Drive",
    eyebrow: "Test Drive",
    title: "一个品类的整轮试驾，结论可复算。",
    intro: "选定品类，跑一轮完整提问集，得到可复核的结论。",
  },
  resources: {
    label: "资源",
    title: "理解 AEO，从这里开始。",
    intro: "从基础概念到实操指南，逐步了解 AI 购物助手如何改变商品被发现的方式。",
  },
  "resources/getting-started": { label: "入门指南", title: "从授权到第一份报告。", intro: "按步骤完成 SP-API 与 Ads API 授权，拿到第一份分析结果。" },
  "resources/glossary": { label: "术语表", title: "AEO、提及比例、话题集。", intro: "本文汇总 AlensX 常用的核心术语与口径。" },
  "resources/aeo": { label: "什么是 AEO", title: "Alexa 怎么挑商品，为什么是现在。", intro: "理解 Agentic Engine Optimization 的基本原理。" },
  "resources/ai-shopping": { label: "AI 购物怎么运转", title: "一次提问背后的四步。", intro: "拆解 AI 购物助手从理解需求到给出推荐的过程。" },
  "resources/geo-seo-aeo": { label: "GEO、SEO 与 AEO", title: "三种引擎，三套判断标准。", intro: "比较传统搜索、生成式引擎与智能体引擎的差异。" },
  "resources/cases": { label: "案例", title: "两个品类的完整过程。", intro: "从诊断到复测的完整案例记录。" },
  "resources/cases/cooker": { label: "案例 · 厨电", title: "厨电品类案例。", intro: "一个厨电品类的完整诊断与复测过程。" },
  "resources/cases/storage": { label: "案例 · 收纳", title: "收纳品类案例。", intro: "一个收纳品类的完整诊断与复测过程。" },
  "resources/faq": { label: "常见问题", title: "授权、数据、计费与边界。", intro: "客户最常问的问题与官方口径。" },
  "resources/method": { label: "方法论", title: "提问集、判断标准与复测。", intro: "AlensX 如何把提问变成可重复的实验。" },
  about: { label: "公司", title: "来自 AIFT 的研究与应用。", intro: "AlensX 由香港人工智能金融科技实验室（AIFT）孵化。" },
  pricing: { label: "定价", title: "选择适合你的套餐。", intro: "体验版、基础版、专业版、企业版。" },
  contact: { label: "联系我们", title: "联系我们。", intro: "商务合作与产品咨询。" },
};

export function hrefFor(page: string) {
  return page ? `/${page}` : "/";
}

export function entryFor(page: string): MenuEntry {
  const entry = MENU_ENTRIES[page];
  return entry ? { slug: page, ...entry } : { slug: page, label: page, description: "" };
}

export const HERO = {
  slogan: ["争取", "Alexa", "推荐，"],
  sloganLines: [
    ["争取", "Alexa", "推荐，"],
    ["获得", "Alexa", "流量，"],
    ["赢得", "Alexa", "转化。"],
  ],
  lead: "5% 的 Alexa 流量，10% 的 GMV 增长潜力。被推荐，才有流量；有流量，才有转化。",
  primary: { label: "试用 AlensX", href: LOGIN_URL, external: true },
  secondary: { label: "查看套餐", href: "/pricing" },
  stats: [
    { n: "4 亿+", k: "过去 12 个月用过 Alexa for Shopping 的买家" },
    { n: "570%", k: "同期买家在 Alexa 上的交互量同比增长" },
    { n: "5 亿+", k: "用于建模的历史商品评论" },
    { n: "20 年", k: "商品与评论数据的时间跨度" },
  ],
  statsNote:
    "Amazon 2026 年第三季度公告（2026-10-29）：过去 12 个月，超过 4 亿客户用过 Alexa for Shopping，交互量同比增长 570%。评论与商品数据来自 AlensX 数据底座：5 亿条评论、3,000 万件商品、20 年跨度。",
};
