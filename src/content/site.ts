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
  'products': { label: '工作台', redirect: 'products/workspace', section: '' },
  'products/workspace': {
    kind: 'workspace', label: '工作台', eyebrow: '工作台',
    title: '全店 AI 可见性与经营数据，收进同一个工作台。',
    intro: '把销量、库存、广告数据与 Alexa 探测结果放进同一张视图。找出最值得先修的商品，按五层闭环推进改动并留下复测记录。',
    preview: {
      image: 'workspace-preview.webp',
      alt: 'AlensX 工作台，左侧为 AI 助手小透，右侧为修复闭环和竞品评估。',
      caption: '工作台 · 五层修复闭环与竞品评估'
    },
    insight: {
      title: '经营底数和 AI 结果，在同一个入口里。',
      intro: '接入店铺后，从销量、库存与广告三个维度核对经营风险。两份 AI 报告也在这里直接打开。',
      tabs: [
        ['销量', '核对销量、销售额、订单、退货和取消率，追查履约风险、结算异常与销量波动。'],
        ['库存', '覆盖 AFN（FBA）与 MFN。按可售天数给出暂停或增加投放建议。日销 3.6 件、只剩 1 天库存时，建议暂停投放。'],
        ['广告', '对照 SP、SB、SD 花费构成、ACOS、ROAS 和高回报活动榜。'],
        ['AI 可见性', '看 T1/T2/T3 声量份额、缺席场景与五星评论实证。', 'visibility-report'],
        ['AI 诊断', '按可撬动的 GMV 上限排列行动清单，逐项查竞品对比证据。', 'conversion-report']
      ],
      note: '新品定规格或老品调价时，还可以预约品类沙盒，推演货架需求与 AI 推荐表现。'
    },
    diagnosis: {
      title: '商品诊断：全店商品，落在同一张矩阵上。',
      intro: '横轴是 AI 可见性，纵轴是声明准确性与证据强度，气泡大小代表 GMV。按象限找到优先修复的商品，再查具体缺口。随时切换到竞品评估，对照同类商品。',
      quadrants: [
        ['潜力商品', '曝光低，优先补场景', 'potential'],
        ['优势领跑', '曝光领先，守住推荐位', 'lead'],
        ['重点改善', '补参数和评论实证', 'improve'],
        ['高声量偏差', '核对实物，纠正描述', 'noise']
      ],
      note: '象限示意。优先检查左上方 GMV 较大的商品，右下方则要核对实物，降低退货与差评风险。'
    },
    groupCards: [
      { icon: 'layers', title: '诊断总览', description: '查看商品总条目、Gap 总数、高严重度 Gap（> 0.8）、待执行方案与数据新鲜度，支持批量自动重跑。' },
      { icon: 'sort', title: '五层修复闭环', description: '从象限定位到 Gap 诊断，确认修复方案，按操作建议修改具体字段，最后进入执行验证。' },
      { icon: 'history', title: '改动留痕', description: '把每次改动与真实探针的前后两轮结果放在一起，团队可以回看谁修改了哪个字段。' }
    ],
    probe: {
      title: '探测引擎：把提问变成可重复的实验。',
      intro: '用持续动态轮换的全新亚马逊账号池，按品类和场景安排多轮真实提问。改动前后沿用同一组问题，分别记录曝光和同台胜率。',
      items: [
        ['曝光探测', '查商品出现在哪些回答里，哪些场景只提到竞品。'],
        ['转化探测', '同一问题重复提问，对照推荐位次与同台胜率。'],
        ['自动与手动', '新品和竞品可以手动即时探测，改动上线后安排定期复测。'],
        ['问题集锁定', '提前锁定实验问题与安慰剂对照问题，以置信区间表示回答波动。']
      ]
    },
    assistant: {
      title: '看完报表，问小透。',
      intro: '小透常驻工作台左侧，结合当前页面、广告、销量、库存、评论和诊断缺口回答问题。独立页支持中英切换，覆盖广告投放、关键词与搜索词、AI 渠道与反馈、AI 就绪度审计、诊断缺口与修复、诊断知识库。',
      features: [
        ['追问原因', '给出那一组问题的原句、助手当时的回答，以及商品描述里缺失的部分。'],
        ['对比竞品', '对同类里被提到最多的商品，按字段拆开对比。'],
        ['整理动作', '把自己能改的地方按可撬动的 GMV 上限排序，输出带字段位置的清单。']
      ],
      dialogue: [
        ['这个商品在「搬家 · 新居」的场景里为什么一次都没被提到？', '这一组共 8 个问题，助手推荐的都是带「可折叠」「免安装」字样的商品。你的标题与五点里没有出现这两个词，A+ 里也没有说明折叠后的尺寸。'],
        ['同类里被提到最多的三个，标题里多写了什么？', '三个商品都在标题前 80 个字符内写了使用场景（小户型、租房、宿舍），并且把折叠尺寸写进了五点第一条。你的标题前 80 个字符全部是材质与容量。']
      ],
      note: '助手不替你决定改什么。它把依据摆出来，改不改仍然是你的判断。'
    },
    access: [
      ['需要什么授权', '单品快测无需店铺授权。完整报告与深度诊断需接入亚马逊 SP-API 与 Ads API。'],
      ['会改我的商品吗', '亚马逊官方 OAuth 只读授权，不写入卖家后台。商品和广告由你自行修改。'],
      ['支持哪些站点', '美国、加拿大、德国、英国。可以先用单品或新品小范围试点。'],
      ['数据怎么存', '租户数据逻辑隔离，授权数据仅用于生成本账号的分析。撤销授权即停止读取。']
    ],
    closing: { title: '注册后先跑一个商品。', intro: '不用先绑定店铺，看到单品结果后再决定是否接入整店。' }
  },
  'products/plugin': {
    kind: 'plugin', label: '浏览器插件', eyebrow: '浏览器插件',
    title: '打开任意亚马逊商品页，左侧当场跑一轮 Alexa 实测。',
    intro: '用五条买家问法查推荐，把当前商品加入竞品池，逐条核对评论。左侧面板里的小透能接着工作台的对话回答问题。',
    heading: '在商品页左侧，完成四项操作。',
    featureIntro: '展开任意一项，查看对应的插件操作界面。',
    features: [
      ['实时 5 问', 'AlensX for probing 一键用该品类 5 条典型买家问法实测 Alexa，也可自由输入问题，查看实时回答。', 'question'],
      ['标记竞品', '打开任意竞品 ASIN，选择「作为竞品分析」，一键加入工作台竞品对比池。', 'rival'],
      ['Customer Say', '读取亚马逊 Customer Say 与评论，按星级统计正负面倾向，提取有实质内容的好评与差评。', 'customer'],
      ['小透与本地 OCR', '和工作台小透共享会话。Ctrl+V 粘贴截图，插件在浏览器本地识别文字，只发送文字，不上传原图。', 'ocr']
    ],
    installation: {
      title: '安装', intro: '插件暂未上架 Chrome 应用商店，通过安装包加载，三步完成。',
      steps: [
        ['获取安装包', '从工作台的「插件」入口下载，或联系我们获取。解压到固定文件夹，之后不要移动或删除。'],
        ['加载扩展', '在 Chrome 地址栏打开 chrome://extensions，开启「开发者模式」，点「加载已解压的扩展程序」，选中解压后的文件夹。'],
        ['登录并刷新', '用与工作台相同的账号登录。回到任意亚马逊商品页刷新一次，左侧面板自动出现。']
      ]
    },
    closing: { title: '打开竞品页，实测 Alexa 怎么回答。' }
  },
  'products/llm-plugin': {
    kind: 'mcp', label: '大模型插件', eyebrow: '大模型插件 · 即将上架',
    title: '在你常用的 AI Agent 里，直接调用 AlensX。',
    intro: '首个平台为 ChatGPT。插件上架后，写标题、改五点时就能调出真实提问、提及比例与报告结论。',
    facts: [
      ['查询场景', '问小户型时，商品出现几次？'],
      ['核对原话', 'Alexa 提到了哪些安装尺寸？'],
      ['查看证据', '哪条五星好评支持这句卖点？']
    ],
    heading: '边写 Listing，边核对买家提问。',
    rationale: '在常用的 AI Agent 里对照探测结果。写标题时核对真实提问，改五点时调出助手原话和买家评论，逐项确认卖点。',
    closing: { title: 'ChatGPT 插件即将上架。', intro: '当前可以在工作台查看报告与探测记录。' }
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
    kind: 'editorial', label: item.title, title: item.title, intro: item.background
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
  'resources/method': { label: '研究方法', redirect: 'products/probe', section: 'method' }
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
