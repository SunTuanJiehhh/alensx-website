import { CONTACT_FORM_URL, LEGAL_LINKS, NAVIGATION, entryFor, hrefFor } from "@/content/site";
import SiteLink from "./SiteLink";
import TrialForm from "./TrialForm";

export default function SiteFooter() {
  return (
    <footer className="site-footer wrap" id="page-footer">
      <div className="foot-intro">
        <SiteLink className="brand" href="/" aria-label="AlensX 首页"><span className="wordmark" aria-hidden="true" /></SiteLink>
        <div className="foot-query"><TrialForm /><div className="foot-query-result" role="status" aria-live="polite" /></div>
      </div>
      <nav className="footer-grid" aria-label="页脚导航">
        {NAVIGATION.filter(menu => menu.groups).map(menu =>
          <div key={menu.page} className="foot-branch"><div className="foot-groups" id={"foot-" + menu.page}>
            {menu.groups?.map(group =>
              <section key={group.title} className="foot-group">
                <h2 className="foot-subhead"><span className="foot-prefix"><SiteLink href={hrefFor(menu.page)} data-page={menu.page}>{menu.label}</SiteLink> · </span>{group.title}</h2>
                <ul className="foot-links">{group.pages.map(page =>
                  <li key={page}><SiteLink href={hrefFor(page)} data-page={page}>{entryFor(page).label}</SiteLink></li>)}</ul>
              </section>)}
          </div></div>
        )}
        <div className="foot-direct"><h2 className="foot-subhead">关于 AlensX</h2>
          <ul className="foot-links">{NAVIGATION.filter(menu => !menu.groups).map(menu =>
            <li key={menu.page}><SiteLink data-page={menu.page} href={hrefFor(menu.page)}>{menu.label}</SiteLink></li>)}
            <li><a href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer">联系我们</a></li>
          </ul>
        </div>
      </nav>
      <div className="footer-bottom">
        <p>Agentic Engine Optimization<br />AlensX 由香港人工智能金融科技实验室（AIFT）研究团队研发，实验室孵化的初创公司 Tolo Analytics 负责商业化运营。</p>
        <div className="foot-legal"><p>© 2026 AlensX · Tolo Analytics Limited</p>
          <p>亚马逊为 Amazon.com, Inc. 的商标。本站与亚马逊无隶属关系。</p>
          <p className="foot-terms">{LEGAL_LINKS.map(([label, url]) =>
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}</p></div>
      </div>
    </footer>
  );
}
