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
        <div className="foot-bottom-main">
          <p className="foot-copy">© 2026 Tolo Analytics Limited</p>
          <nav className="foot-terms" aria-label="法律条款">
            {LEGAL_LINKS.map(([label, url]) =>
              <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
          </nav>
        </div>
        <details className="foot-locale">
          <summary aria-label="语言与地区：简体中文">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
            </svg>
            <span>简体中文</span>
            <i aria-hidden="true" />
          </summary>
          <ul>
            <li><a href="/" aria-current="true">简体中文</a></li>
            <li><span>English<i className="foot-soon">即将上线</i></span></li>
          </ul>
        </details>
      </div>
      <p className="foot-trademark">Amazon 与 Alexa 为 Amazon.com, Inc. 的商标，本站与亚马逊无隶属关系。</p>
    </footer>
  );
}
