export const LOGIN_URL = "https://a-lens.com/login";

// 四份法律文件暂统一指向登录页（文件在登录页底部挂出），
// 拿到各自的直链后逐条替换即可。
export const LEGAL_LINKS = [
  ['平台服务协议', LOGIN_URL],
  ['资料隐私声明', LOGIN_URL],
  ['免责声明及隐私政策', LOGIN_URL],
  ['电商卖家客户授权书', LOGIN_URL]
] as [string, string][];
export const CONTACT_FORM_URL = "https://ucnwnz2zh77a.feishu.cn/share/base/shrcnXb9EyYRnxtqNNKR1LPdN6d";

export type NavGroup = { title: string; pages: string[] };
export type NavMenu = { label: string; page: string; groups?: NavGroup[] };
type MenuEntry = { label: string; description: string; dim?: boolean };

export const NAVIGATION: NavMenu[] = [
  { label: '产品', page: 'products', groups: [
    { title: '在哪里用', pages: ['products/workspace', 'products/plugin', 'products/llm-plugin'] },
    { title: '提供什么', pages: ['products/visibility-report', 'products/conversion-report', 'products/test-drive'] }
  ] },
  { label: '探索', page: 'resources', groups: [
    { title: '开始使用', pages: ['resources/getting-started', 'resources/glossary'] },
    { title: '发现', pages: ['resources/aeo', 'resources/ai-shopping', 'resources/geo-seo-aeo', 'resources/cases', 'resources/faq'] }
  ] },
  { label: '公司', page: 'about' },
  { label: '定价', page: 'pricing' }
];

export const MENU_ENTRIES: Record<string, MenuEntry> = {
  'products/workspace': { label: '工作台', description: '含 AI 助手，批量分析与改动跟踪' },
  'products/plugin': { label: '浏览器插件', description: '在商品页直接看 AI 推荐表现' },
  'products/llm-plugin': { label: '大模型插件', description: '在常用的 AI Agent 里直接调用，即将上架', dim: true },
  'products/visibility-report': { label: 'AI 可见性报告', description: '买家提问下的提及与缺席' },
  'products/conversion-report': { label: '卖家转化报告', description: '商品页与评论里的转化障碍' },
  'products/test-drive': { label: 'Test Drive', description: '一个品类的整轮试驾，结论可复算' },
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
    title: "把 AEO 放进每天的运营里。",
    intro: "每天要查的，用工作台、插件或大模型插件；要拿去汇报的，用两份报告或 Test Drive。底层是同一套提问集、判断标准与数据。"
  },
  'products/workspace': {
    kind: 'workspace', breadcrumb: false, label: '工作台', eyebrow: '工作台', title: '把 AI 可见性，交给整个团队。',
    intro: '整店商品进同一张表，按子账号分工：谁先修、差在哪个字段、改完有没有用，都在同一处记录。',
    short: '批量分析商品，跟踪提及、建议与复测记录。',
    preview: {
      image: 'workspace.jpg',
      alt: 'AlensX 工作台界面：左侧 AI 助手，右侧五层修复闭环与象限定位。',
      caption: '工作台 · 五层修复闭环'
    },
    probe: {
      title: '探针引擎（Probe）：把提问变成可重复的实验。',
      intro: '探针引擎替你把任务跑掉：按品类与场景生成买家提问，每个问题多轮真实提问，分别记录「有没有被提到」与「排在什么位置」。两种结果分开统计，才看得出是没被提到，还是被提到后没被选中；样本不足时给区间，不给单点。',
      items: [
        ['转化探测', '关注商品在被推荐时是否进入前列。同一问题重复提问，看位次分布，而不是只看一次结果。'],
        ['提及探测', '关注商品是否出现在助手的回答里。没被提到的问题，往往是你完全缺席的场景。'],
        ['自动与手动', '新品、改动上线后的复测可以自动执行；临时想查一个场景，手动跑一轮就够。'],
        ['问题集锁定', '问题在开跑前锁定，改动前后用同一套问题复测。没有同一把尺子，前后对比没有意义。']
      ]
    },
    overview: {
      title: '工作台 · 话题集总览', asin: 'B0B9F41M7X',
      metrics: [['44.2%', '提及比例'], ['11', '覆盖场景'], ['6', '缺席场景'], ['±6.1', '区间宽度']],
      scenes: [['送礼 · 节日', 12, 24], ['厨房小家电', 9, 12], ['搬家 · 新居', 0, 8], ['一人食', 5, 8]],
      note: '「搬家 · 新居」8 个问题里一次没有被提到'
    },
    insight: {
      title: '经营底数和 AI 结果，在同一个入口里。',
      intro: '授权店铺之后，商品和经营的大盘都在这里：销量、库存、广告，哪一项在冒风险，打开就能看到。两份 AI 报告也在这里打开。',
      tabs: [
        ['销量', '销量、销售额、订单量，退货与履约风险单独标记。趋势之外，拆开环比变化是哪个环节在动。', false],
        ['库存', '总库存、库存价值、平均周转天数与预计可售天数，配投放建议：哪些该暂停，哪些可以加。', false],
        ['广告', '展示、点击、花费与 ROAS，按广告活动排开，高投入低回报的先处理。', false],
        ['AI 可见性', 'AI 可见性报告在这里看：哪些提问被提到、哪些场景缺席。', true],
        ['AI 诊断', '卖家转化报告在这里看：商品页上哪一句话没说服人，落到要改的字段。', true]
      ],
      note: '两份报告不用另外找入口，就在「AI 可见性」与「AI 诊断」两个标签里打开。'
    },
    diagnosis: {
      title: '商品诊断：全店商品，落在同一张矩阵上。',
      intro: '跑完一轮，哪些商品有问题、严重到什么程度，都落在这张图上：横轴 AI 可见性，纵轴声明准确性，气泡大小是 GMV。建议采不采纳、先改哪一件，由你决定。之后按五层修复闭环一步步走：象限定位、Gap 诊断、修复方案、操作建议、执行验证，改一处、复测一处，结果回到原图。',
      quadrants: [
        ['潜力商品', '证据充分 · 可见性偏低', 'potential'],
        ['优势领跑', '证据充分 · 可见性领先', 'lead'],
        ['重点改善', '证据偏弱 · 可见性偏低', 'improve'],
        ['高声量偏差', '可见性较高 · 声明待纠偏', 'noise']
      ],
      note: '气泡大小代表 GMV。点开任意商品，能看到它的 Gap 记录与下一步动作。'
    },
    groupCards: [
      { icon: 'layers', title: '诊断矩阵', description: '全店商品在同一张图上比较：AI 可见性、声明准确性、GMV 三个维度，先修影响最大的那几个。' },
      { icon: 'sort', title: 'Gap 诊断', description: '每个 ASIN 的差距按影响排序：缺哪个场景、差哪个字段、严重到什么程度。' },
      { icon: 'history', title: '改动留痕', description: '在系统里登记一次改动，复测前后就能对上：改了哪个字段、改完有没有用。换人接手也能接上。' }
    ],
    assistant: {
      title: '看完报表，问小透。',
      intro: '小透在每个功能的左侧，看到哪问到哪；也可以单独打开助手页面，直接提问或发起一次分析。它读的是你自己账号下的数据：诊断结果、广告、销量与买家评论，能回答为什么，也能把下一步动作排成清单。',
      features: [
        ['追问原因', '给出那一组问题的原句、助手当时的回答，以及商品描述里缺失的部分。'],
        ['对比竞品', '对同类里被提到最多的商品，按字段拆开对比。'],
        ['整理动作', '把自己能改的地方按影响排序，输出带字段位置的清单。']
      ],
      dialogue: [
        ['这个商品在「搬家 · 新居」的场景里为什么一次都没被提到？', '这一组共 8 个问题，助手推荐的都是带「可折叠」「免安装」字样的商品。你的标题与五点里没有出现这两个词，A+ 里也没有说明折叠后的尺寸。'],
        ['同类里被提到最多的三个，标题里多写了什么？', '三个商品都在标题前 80 个字符内写了使用场景（小户型、租房、宿舍），并且把折叠尺寸写进了五点第一条。你的标题前 80 个字符全部是材质与容量。']
      ],
      note: '助手不替你决定改什么。它把依据摆出来，改不改仍然是你的判断。'
    },
    access: [
      ['需要什么授权', '完整分析需要 SP-API 与 Ads API 双授权，走亚马逊官方页面完成。插件在未授权时也能看单页的基础结果。'],
      ['会改我的商品吗', '不会。产品只读，所有修改由你自己在卖家后台执行。'],
      ['支持哪些站点', '美国、加拿大、德国、英国。其他站点会根据用户需求陆续开放。'],
      ['数据怎么存', '授权数据仅用于生成你的分析报告，不与其他卖家共享。撤销授权后停止读取。']
    ],
    closing: { title: '注册后先跑一个商品。', intro: '不用先绑定店铺，第一个商品出结果后再决定要不要接整店。' }
  },
  'products/plugin': {
    kind: 'plugin', breadcrumb: false, label: '浏览器插件', eyebrow: '浏览器插件', title: '看竞品，不用等报告。',
    introPhrases: ['打开任何一个亚马逊商品页，', '左侧面板', '直接跑一轮真实提问：', '这件商品', '会不会被推荐、', '被怎么描述，', '当场看到。'],
    get intro() { return this.introPhrases.join(''); },
    short: '在浏览商品时查看单页分析。',
    heading: '一件商品，当场跑完一轮提问。',
    featureIntro: '看竞品、看自己、看榜单上突然起来的商品。不用等下一份报告，看到差距就能改，先修影响成交的那几件。',
    features: [
      ['一键探查', '用这个品类常见的一组买家问法，交给探针引擎跑一轮，逐条看 Alexa 会不会推荐这件商品。'],
      ['竞品分析', '当前页面的商品直接标记为竞品，与自己的 ASIN 并排比对。'],
      ['页面侧边实时 Alexa', '不离开商品页，就能看到助手对这件商品的判断与措辞。'],
      ['Customer Say 与评论', '读取页面上的买家评论，按好评与差评各抓一条实质评论，统计正负面比例。'],
      ['AI 助手', '与工作台同一个助手小透、同一份上下文，随时接着追问。']
    ],
    installation: {
      title: '安装', intro: '插件暂未上架 Chrome 应用商店，通过安装包加载，三步完成。',
      steps: [
        ['获取安装包', '从工作台的「插件」入口下载，或联系我们获取。下载后解压到一个固定文件夹，之后不要移动或删除。'],
        ['加载扩展', '在 Chrome 地址栏打开 chrome://extensions，打开右上角的「开发者模式」，点「加载已解压的扩展程序」，选中解压出的文件夹。'],
        ['登录并刷新', '用与工作台相同的账号登录。回到任意亚马逊商品页刷新一次，右侧面板自动出现。']
      ]
    },
    closing: { title: '装好之后，先看一个竞品。', intro: '用自己的商品和三个竞品对照，比单看一份报告更快看出差距。' }
  },
  'products/llm-plugin': {
    kind: 'mcp', breadcrumb: false, label: '大模型插件', eyebrow: '大模型插件', status: '即将上架',
    title: '把 AI 可见性，装进你常用的 AI Agent。',
    intro: 'AlensX 以插件形式上架大模型的插件商城。首个平台为 ChatGPT，其他平台确定后另行公布。装好之后，在你常用的 AI Agent 里直接调用，问一句「这件商品在小户型场景下被提到了吗」，当场拿到结论。',
    short: '在常用的 AI Agent 里直接调用 AlensX。',
    facts: [
      ['当前状态', '开发中，ChatGPT 插件即将上架。'],
      ['上架节奏', '首个平台为 ChatGPT，其他平台以官方公布为准。'],
      ['能用什么', '查询提及比例与缺席场景、读取报告结论、按商品追问。']
    ],
    heading: '报告是给人看的，插件是给流程用的。',
    rationale: '装上之后，运营写标题、写五点的时候可以边写边核对：这句话能不能对上买家的提问。团队在各自常用的 AI Agent 里查，不用来回切页面，也不用等下一次复测才知道改得对不对。标题和五点先对上提问，商品先进入回答，才谈得上流量与转化。',
    closing: {
      title: '先注册，上架时通知你。',
      intro: '上架时间未定，注册后我们会在账号内通知。'
    }
  },
  'products/test-drive': {
    kind: 'editorial', label: 'Test Drive', eyebrow: 'Test Drive',
    title: "上新之前，先做一次试驾。",
    intro: "Test Drive 是 AlensX 的沙盒产品：在一个品类里跑完整一轮真实提问，拿到可复算的结论，再决定要不要投入。"
  },
  'products/visibility-report': {
    kind: 'editorial', label: 'AI 可见性报告', eyebrow: 'AI 可见性报告',
    title: "可见性，是可以量出来的。",
    intro: "按人群与购买需求生成提问，逐个问购物助手，把「被提到几次、排在第几、被怎么描述」算成三个可以复算的数字。"
  },
  'products/conversion-report': {
    kind: 'editorial', label: '卖家转化报告', eyebrow: '卖家转化报告',
    title: "商品页上，哪一句话没说服人。",
    intro: "把标题、五点、图片、价格与评论放在一起比对，找出买家在下单前犹豫的原因，按影响排好序，落到具体要改的字段。"
  },
  'resources': {
    kind: 'editorial', label: '资源中心',
    title: "先把概念理清，再决定怎么用。",
    intro: "AEO 是什么、授权怎么走、报告怎么读、哪些事这套方法做不到。七个页面，读完你就能自己判断。"
  },
  'resources/getting-started': {
    kind: 'editorial', label: '入门指南',
    title: "先从一件商品开始。",
    intro: "填一个 ASIN，十五分钟左右看到它在真实买家提问里的位置。"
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
    title: "先测，再改，再复测。",
    intro: "每一份记录都带样本量与边界。"
  },
  'resources/faq': {
    kind: 'editorial', label: '常见问题',
    title: "先把这些问清楚。",
    intro: "概念、测量、授权、协作与边界。没找到答案的，直接问我们。"
  },
  'resources/cases/cooker': {
    kind: 'editorial', label: '案例 01 · 厨房电器',
    title: "被看见，不等于被选中。",
    intro: "投放 15 个商品，10 个至少出现过一次。444 条回答里 303 条只有竞品，同台 347 次比较只赢 44 次——不是没进场，是进场后没赢。"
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
    intro: "你有增长目标。我们有对应的档位。"
  },
  'contact': {
    kind: 'editorial', label: '联系我们',
    title: "想聊什么，都可以。",
    intro: "产品问题、Test Drive 预约、渠道合作、媒体采访，用同一个入口。"
  },
  'resources/method': { label: '研究方法', redirect: 'products', section: 'method' }
};

export function pageFor(path: string) {
  return Object.hasOwn(PAGES, path) ? PAGES[path as keyof typeof PAGES] : undefined;
}

export function hrefFor(page = "", section = "") {
  return "/" + page + (section ? "#" + encodeURIComponent(section) : "");
}

export function entryFor(path: string): MenuEntry {
  return MENU_ENTRIES[path] ?? { label: pageFor(path)?.label ?? path, description: "" };
}
