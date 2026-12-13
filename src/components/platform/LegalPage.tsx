const terms = "https://a-lens.com/agreements/A%C2%B7lensX%E7%94%A8%E6%88%B7%E6%9C%8D%E5%8A%A1%E5%8D%8F%E8%AE%AE.pdf";
const privacy = "https://a-lens.com/agreements/A%C2%B7lensX%E9%9A%90%E7%A7%81%E5%8D%8F%E8%AE%AE.pdf";

const references: Record<string, string[]> = {
  "legal/terms": ["用户服务协议", "注册、登录或使用服务前，请查阅完整协议。条款涵盖账号管理、平台连接、AI 输出、服务与责任限制。"],
  "legal/privacy": ["隐私政策", "隐私政策说明账号信息、平台授权数据的使用目的、保存期限及访问、更正、删除和撤回授权的方式。"],
  "legal/disclaimer": ["用户服务协议第十六条及隐私政策", "第三方数据和 AI 输出可能存在错误或延迟。请结合实际经营情况独立判断，分析结果不保证改善经营业绩。适用法律明确规定不得排除或限制的责任不受影响。", "涉及个人信息与平台数据的处理，请同时阅读隐私政策。"],
  "legal/authorization": ["用户服务协议第五条及隐私政策第四、十八条", "请确认您有权连接店铺及授权处理相关数据。完整分析需要在亚马逊官方页面分别确认 SP-API 和 Ads API 权限。本页仅说明授权范围，不会发起或代替授权。", "AlensX 只读获取分析需要的店铺、商品、经营或广告表现数据，不要求提供亚马逊登录密码或验证码。商品和广告改动由您自行完成。", "两项授权可分别在各自的应用管理页面撤销。撤销后停止通过相应授权同步新数据，已同步数据的处理详见隐私政策。"]
};

export default function LegalPage({ path, title }: { path: string; title: string }) {
  const [source, ...paragraphs] = references[path];
  return <article className="wrap brief">
    <h1>{title}</h1>
    <h2>{source}</h2>
    {paragraphs.map(p => <p key={p}>{p}</p>)}
    <p>以上为条款导读，完整内容以登录页公布的原文为准。</p>
    <div className="ax-buttons">
      {path !== "legal/privacy" && <a className="button primary" href={terms} target="_blank" rel="noopener noreferrer">用户服务协议原文 ↗</a>}
      {path !== "legal/terms" && <a className={"button " + (path === "legal/privacy" ? "primary" : "secondary")} href={privacy} target="_blank" rel="noopener noreferrer">隐私政策原文 ↗</a>}
    </div>
  </article>;
}
