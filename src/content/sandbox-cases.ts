export const sandboxIndex = "/resources/cases?type=sandbox#sandbox-cases";

const cases = [
  {
    steps: ["确定容量","比较材质","核对评论"], limit: undefined,
    slug: "price-band", topic: "价格带", title: "多花 $5.50，买的是更大、更能蒸",
    summary: "+$5.50 → 容量 +0.4L / 材质未升级",
    background: "目标价 $45.99，高出主销带一档。两档主流内胆都是不粘材质，凭什么多收 $5.50？",
    unit: "代表标价 · 美元", bars: [["$30–40", 36.99], ["$40–50", 42.49]],
    reading: "两档容量从 1.6L 升至 2.0L。带蒸屉的占比从 25% 升至 33%，带分隔的从 0% 升至 17%。高一档的样本能多做一道菜，材质仍为 nonstick。",
    decision: "用容量和烹饪功能支撑溢价。",
    actions: ["进入 $40–50 档，优先做 2.0L 或增加蒸屉、分隔。", "只换材质的方案留在 $30–40 档比较。", "核对买家评论，验证哪些功能值得多付钱。"],
    note: "Top 50 样本；$40–50 只有 6 个 ASIN，功率还缺失；价格是 listing price，不是支付意愿。它告诉我们“货架上在卖什么”，不告诉我们“消费者一定愿意付多少”。"
  },
  {
    steps: ["先看主销款","跟踪具体商品","单独评估大锅"], limit: undefined,
    slug: "brand-share", topic: "品牌集中度", title: "DEZIN 的王牌是 1.5–2L，不是 6L",
    summary: "6L 仅占 9.4% / Top 5 三款是 1.5L",
    background: "DEZIN 拿下类目 29.7% 的销售额。最显眼的是 $79.99 的 6L 旗舰，跟着它做就能走量吗？",
    unit: "DEZIN 品牌内销售额占比 · %", bars: [["6L 旗舰", 9.4], ["其他商品", 90.6]],
    reading: "前五款里有三款是 $34.99–39.99 的 1.5L。按月度商品统计，前十款合计份额（CR10）为 30.9%，集中度指数 HHI 为 149.6。头部品牌的销量分散在多件商品上。",
    decision: "优先对标小容量主销款。",
    actions: ["先评估 $34–40 的 1.5–2L 不粘锅。", "逐款跟踪 DEZIN 前三名 ASIN 的价格与配置。", "6L 单独评估，不承担首发走量任务。"],
    note: "品牌份额是 TTM，ASIN 层是月度；DEZIN 新 2L ASIN 可能是同型号新 ASIN/变体，不能直接当“全新产品成功案例”。"
  },
  {
    steps: ["确定首发价","选择差异化方向","调整首发顺序"], limit: undefined,
    slug: "new-launches", topic: "新品快车道", title: "新品快车道：2L 不粘 $32–40",
    summary: "6L dual 仅 +5% / 2L 最高 +1,525%",
    background: "2026 年 4–7 月追踪到 38 个新品。大容量双区锅看起来功能更多，实际增长最快的是哪一档？",
    unit: "样本增长率 · %", bars: [["6L 双区", 5], ["Bear", 194], ["Miggu", 1525]],
    reading: "增长突出的组合是 2L 不粘、700–1000W、$32–40。DEZIN 新 ASIN 售出 1,639 件。Bear 与 Miggu 增幅差异很大，不能把单款高增速当作品类增速。",
    decision: "用 2L 不粘锅验证首发需求。",
    actions: ["把 $32–40 作为首发价格带。", "在低价带蒸屉与双电压旅行款中选一条做差异化。", "暂缓 6L 双区款首发。"],
    note: "first_date_available 是追踪首见日，不是精确首发日；2026-04 有 coverage break；价格是 listing price；增长是描述性，不是因果。"
  },
  {
    steps: ["补足实证","排除不实描述","复测回答"], limit: 45,
    slug: "ai-visibility", topic: "AI 可见度", title: "AI 只看见你的容量，没看见你的本事",
    summary: "品类 0/45 vs 2.6 Qt 属性 6/12",
    background: "问电火锅品类时，45 条回答没有一次提到目标品牌。限定 2.6 Qt 后，12 条回答中有 6 条出现。助手记住了哪些卖点？",
    unit: "品类答案提及次数 · 共 45 条", bars: [["Cullinsss", 0], ["DEZIN", 37], ["TopWit", 24]],
    reading: "6 条属性命中里有 5 条只关联容量。AI 甚至判断它「没有蒸屉」。概念款与实际在售型号仍需核对，不能据此断定实物配置。",
    decision: "让每项真实配置都有可核对的证据。",
    actions: ["核实蒸屉、350/800W 后补进标题、五点和 A+，对照实拍与评论。", "不具备可拆卸结构，就不写 removable。", "用 3 个账号各复测 2 轮，分开记录提及和描述准确性。"],
    note: "样本小；target 是 pre-ASIN 概念；live ASIN 身份待确认；评论 29–121 vs 1.1k–4.4k；AI 提及 ≠ 推荐 ≠ 购买。"
  },
  {
    steps: ["拆分竞品","分析推荐理由","核对备货计划"], limit: 45,
    slug: "ai-only", topic: "AI-Only", title: "AI 的热度，不一定是货架的需求",
    summary: "Aroma AI 24/45，JS 仅 1.7%",
    background: "Aroma 和 VEGAS 频繁出现。新品团队要不要照着它们的配置备货？",
    unit: "品牌提及次数 · 共 45 条 / 左侧为货架份额", bars: [["Aroma · 1.7%", 24], ["VEGAS · 0%", 21], ["DEZIN · 29.7%", 37]],
    reading: "Aroma 在超过一半的回答里被提到，过去 12 个月的货架份额却只有 1.7%。VEGAS 有 21 次提及，货架份额为 0%。",
    decision: "将销售竞品和 AI 观察对象分开管理。",
    actions: ["用 JS 货架数据建立销售竞品集，另列 AI 高频品牌。", "回看原始问题与回答，找出助手引用的功能与场景。", "结合销售数据安排备货和广告预算。"],
    note: "45 条品类答案；AI 提及是文本计数，不是推荐率；JS 是 TTM 份额；Aroma / VEGAS 的提及可能来自旧内容或个别 query。"
  },
  {
    steps: ["筛选高风险品牌","检查页面证据","重复测试"], limit: 45,
    slug: "shelf-only", topic: "Shelf-Only", title: "货架卖得好，不等于 AI 看得见",
    summary: "Audecook JS 4.4%，AI 0/45",
    background: "货架上的畅销品牌，换到 AI 购物入口还会领先吗？Audecook 占 4.4%，在 45 条品类回答里却完全缺席。",
    unit: "品牌提及次数 · 共 45 条 / 左侧为货架份额", bars: [["Audecook · 4.4%", 0], ["Food Party · 6.1%", 6], ["Stariver · 4.6%", 7], ["Bear · 5.0%", 13], ["DEZIN · 29.7%", 37]],
    reading: "货架与 AI 名单仅 10 个品牌重叠。买家问易清洗、蒸屉或不粘时，助手能否从商品页和评论找到证据，需要逐项核对。",
    decision: "给货架强、AI 弱的商品单列风险清单。",
    actions: ["筛出 JS 份额高、AI 提及只有 0–7 次的品牌。", "核对商品页、结构化属性和评论里的证据缺口。", "用同一组问题复测 AI 表现，另行跟踪货架排名。"],
    note: "AI 提及来自 45 条品类答案；品牌级文本计数，不是推荐率；JS 是 TTM 份额；重叠 10 个品牌，不是精确 ASIN join。"
  },
] as const;

export const sandboxCases = cases.map((item, i) => ({
  ...item, number: String(i + 1).padStart(2, "0"), route: "resources/cases/sandbox-hotpot-" + item.slug,
}));
