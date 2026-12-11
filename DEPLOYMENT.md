# AlensX 官网 · 部署与交接说明

> 交接对象：产研 / 运维团队
> 版本：2026-12-11（含案例 05 电热锅）
> 线上示例：https://suntuanjiehhh.github.io/
> 源码仓库：https://github.com/SunTuanJiehhh/alensx-website

---

## 1. 这是什么

AlensX 的市场官网，纯静态站点，面向跨境电商卖家介绍 AEO（Agentic Engine Optimization）产品。

- **没有任何后端**：无数据库、无接口、无表单提交、无登录态。
- **所有内容是构建时写死的**，改文字要改源码再重新构建。
- 页面共 30 个静态路由，全部预渲染成 HTML。

线上唯一的外部依赖是三个跳转链接：

| 用途 | 地址 | 配置位置 |
| --- | --- | --- |
| 登录 / 注册 | `https://a-lens.com/login` | `src/content/site.ts` 的 `LOGIN_URL` |
| 联系我们 | 飞书共享表单 | `src/content/site.ts` 的 `CONTACT_FORM_URL` |
| 页面内的站内链接 | 相对路径 | `src/content/editorial.js` 的 `route` 字段 |

换域名、换表单、接自己的登录系统，只需要改前两个常量。

---

## 2. 技术栈

| 项 | 版本 |
| --- | --- |
| Next.js | 16.4.6（App Router） |
| React | 19.3.0 |
| TypeScript | 5.x |
| 样式 | 手写 CSS（`src/styles/`），Tailwind 4.3.3 只作为 Turbopack 的 CSS 处理链 |
| 包管理 | npm（已提交 `package-lock.json`） |
| Node | 建议 20 LTS 及以上（开发时用的是 25.8.2） |

注意：Next 16 与旧版本有破坏性变更。改代码前先看 `node_modules/next/dist/docs/`，不要按旧版经验写。

---

## 3. 目录结构

```
alensx-website/
├── src/
│   ├── app/
│   │   ├── (home)/                首页
│   │   ├── (content)/[...slug]/   所有二级页面（由内容表驱动）
│   │   └── SiteDocument.tsx       <head>、字体、全局脚本
│   ├── components/
│   │   ├── home/                  首页各区块（每个区块一个组件）
│   │   └── platform/              二级页面的渲染器
│   ├── content/
│   │   ├── site.ts                页面注册表：标题、导语、菜单、外链常量
│   │   └── editorial.js           二级页面的正文区块（全部文案在这里）
│   └── styles/
│       ├── site.css               全局与首页
│       └── editorial.css          二级页面
├── public/
│   ├── assets/                    案例线稿、团队照片、logo（约 6.7 MB）
│   ├── fonts/                     本地字体（约 16 MB，不要删）
│   └── vendor/, motion/           动效与第三方脚本
├── scripts/deploy-pages.sh        GitHub Pages 一键发布脚本
├── next.config.ts                 静态导出开关在这里
└── DEPLOYMENT.md                  本文件
```

**关键规则：文案不进组件。** 首页每个区块的标题和正文写在 `src/components/home/*.tsx` 里；二级页面的全部正文写在 `src/content/editorial.js` 里，由 `src/components/platform/EditorialPage.jsx` 按 `layout` 类型渲染。

---

## 4. 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000 。

---

## 5. 构建与产物

```bash
STATIC_EXPORT=1 npm run build
```

产物在 `out/`，是纯静态文件，任意静态托管都能跑。导出模式下：

- `output: "export"`
- `trailingSlash: true`（每个页面是 `目录/index.html`，链接必须带尾斜杠）
- `images.unoptimized: true`（没有 Next 图片服务）

**不要直接 `npm run build`**（不带环境变量）。那会走非导出分支，启用 redirects 和 headers，产物依赖 Node 服务端。

---

## 6. 部署

### 方式 A：任意静态托管或自建 Nginx（推荐给产研）

1. `STATIC_EXPORT=1 npm run build`
2. 把 `out/` 整个目录上传到对象存储 / CDN / Nginx 根目录
3. 站点根加 `.nojekyll` 空文件（仅 GitHub Pages 需要）

Nginx 需要把目录映射到 `index.html`，并保证 `/foo/` 能取到 `/foo/index.html`。

### 方式 B：Vercel / Netlify

直接连仓库即可，构建命令写 `STATIC_EXPORT=1 npm run build`，输出目录 `out`。

### 方式 C：现在的 GitHub Pages（供参考，不建议产研沿用）

```bash
bash scripts/deploy-pages.sh
```

脚本做的事：静态导出 → 补 `.nojekyll` → 在 `out/` 里重新 git init → 强制推送到 `SunTuanJiehhh/SunTuanJiehhh.github.io` 的 main 分支。约 1 分钟生效。

> 这是个人账号的用户主页仓库，只适合做预览。正式域名请走方式 A 或 B。

---

## 7. 内容怎么改

### 7.1 改某个页面的标题或导语

`src/content/site.ts` 的 `PAGES` 表，按路径取键：

```ts
'resources/cases/hotpot': {
  kind: 'editorial',
  label: '案例 05 · 厨房电器',      // 浏览器标题、面包屑
  title: '广告在转化，300 条回答里只有 1 条提到它。',
  intro: '……'
}
```

同一文件顶部的 `MENU_ENTRIES` 控制顶部导航的下拉说明文案。

### 7.2 改二级页面的正文

`src/content/editorial.js`，按路径分组，每组是一个区块数组：

```js
"resources/cases/hotpot": [
  { layout: "categoryPhoto", photo: "case-hotpot.svg", alt: "厨房电器品类" },
  { layout: "caseStory", items: [["起始条件", "…"], ["发现的缺口", "…"]] },
  { layout: "listing", listing: { caption, rows }, remedies: { title, items } },
  { layout: "comparison", title, intro, columns, items, note },
  { layout: "notes", title, items },
  { layout: "closing", title, intro, note, actions }
]
```

可用的 `layout` 类型（在 `EditorialPage.jsx` 的 `ContentBlock` 里实现）：

`categoryPhoto` `caseStory` `listing` `comparison` `notes` `closing` `caseIndex` `faq` `metrics` `breakdown` `definitions` `steps` `reading` `report` `reportAside` `sample` `scope` `terms` `plans` `pricingTable` `directory` `contact` `lab` `faculty` `organisations` `paths` `quote` `conversionPreview`

新增页面 = 在 `site.ts` 的 `PAGES` 加一条 + 在 `editorial.js` 加一组区块，路由自动生成（`[...slug]` 的 `generateStaticParams` 会读 `PAGES`），不需要改路由文件。

### 7.3 新增案例

1. 图片放 `public/assets/`，命名 `case-<品类>.svg`（520×400，深色底，白色线稿）
2. `editorial.js` 的 `"resources/cases"` 的 `caseIndex.items` 末尾加一张卡
3. 同文件加 `"resources/cases/<slug>"` 一组区块
4. `site.ts` 的 `PAGES` 加 `<slug>` 条目
5. 前后案例的 `closing.actions` 里互相加「看另一个案例」

**不要在文案里写死案例总数**（如「五份记录」）。案例会继续增加，数量词会过时。

---

## 8. 资源规范

| 类型 | 规格 |
| --- | --- |
| 案例线稿 | SVG，`viewBox="0 0 520 400"`，深色底 `#07080a`，白色发光线条 |
| 团队照片 | 竖版 960×1200，白底或深底统一 |
| 字体 | 思源黑体，放 `public/fonts`，本地加载，不引 CDN |
| 图片 | 静态导出下不做 Next 图片优化，上传前自行压缩 |

---

## 9. 不能改的内容（品牌口径）

这些是业务方确认过的红线，改文案时不要动：

1. **主口号是 CEO 原话，一字不改**：「争取 Alexa 推荐，获得 Alexa 流量，赢得 Alexa 转化。」
2. **AEO 全称只用 Agentic Engine Optimization**。不写 Answer Engine Optimization，不写「Agentic AEO」。
3. **不承诺**销量增幅、推荐结果、SLA、提速倍数。
4. **不猜** Alexa 内部权重与算法规则；**不贬低**竞品。
5. **案例数据必须带边界**：样本量、日期、口径写清楚；情景测算标注「测算」，不能当实测增幅。
6. **「24–48 小时出报告」是内部口径**，不写进任何对客页面。
7. **法务敏感数字**（店铺 GMV、ACOS、转化率）不对外披露，用「店铺主力款之一，广告在稳定出单」这类相对表述。

---

## 10. 已知限制

- 纯静态：搜索、表单提交、多语言切换都没有后端支撑。联系表单是跳转到飞书共享表单。
- 无站点地图与 robots.txt（当前未生成）。正式上线前建议补 `sitemap.xml` 和 `robots.txt`。
- 无分析埋点。需要的话在任何位置加统计脚本即可。
- 页面文案与产品实际功能需人工同步：产品页里描述的功能状态以业务方最新口径为准（如浏览器插件「开发中」）。
- `.claude/` 是本地预览配置，已加入 `.gitignore`，与部署无关。

---

## 11. 验收清单

部署后逐项确认：

- [ ] 首页 `/` 200，四个区块顺序正常，无横向滚动条
- [ ] 案例库 `/resources/cases/` 五张卡，第五张左对齐
- [ ] 案例详情 `/resources/cases/hotpot/` 六段完整，左右两栏横线对齐
- [ ] 手机宽度 375px：首屏标题不断词，案例库单列
- [ ] 顶部导航下拉可展开，链接可达
- [ ] 所有「注册使用」按钮跳 `https://a-lens.com/login`
- [ ] 「联系我们」跳飞书表单
- [ ] 字体正常加载（不是系统默认黑体）
- [ ] 控制台无报错

---

## 12. 交接

- 内容与品牌口径：TJ（市场）
- 现有预览站与源码：GitHub `SunTuanJiehhh/alensx-website`
- 正式域名与托管：待产研确定

有任何与本说明不一致的地方，以业务方最新口径为准，并在本文件里补一条修订记录。

## 修订记录

| 日期 | 内容 |
| --- | --- |
| 2026-12-11 | 首次交接：案例库扩到 5 条，新增案例 05 电热锅 |
