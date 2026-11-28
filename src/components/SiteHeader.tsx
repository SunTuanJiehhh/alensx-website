"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { LOGIN_URL, NAVIGATION, entryFor, hrefFor } from "@/content/site";
import SiteLink from "./SiteLink";
import { mountNavigation } from "./navigation-interactions";

function Contact({ className, current }: { className: string; current?: boolean }) {
  return <SiteLink className={className} data-page="contact" href="/contact" aria-current={current ? "page" : undefined}>联系我们</SiteLink>;
}

function TrialLink({ className }: { className: string }) {
  return <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className={className}>试用 AlensX</a>;
}

export default function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const path = (usePathname() ?? "/").replace(/^\/+|\/+$/g, "");
  useEffect(() => {
    if (header.current) return mountNavigation(header.current);
  }, []);

  return (
    <header ref={header} className="site-header ax-site-nav">
      <div className="header-row wrap">
        <SiteLink className="brand" href="/" aria-label="AlensX 首页"><span className="wordmark" aria-hidden="true" /></SiteLink>
        <nav className="main-nav" id="main-nav" aria-label="主导航">
          <div className="ax-nav-items">
            {NAVIGATION.map(menu => {
              if (!menu.groups) return <SiteLink key={menu.page} href={hrefFor(menu.page)} data-page={menu.page}
                className="ax-nav-link" aria-current={path === menu.page ? "page" : undefined}>{menu.label}</SiteLink>;
              const id = "ax-nav-" + menu.page;
              return <div key={id} className="ax-nav-branch">
                <div className="ax-nav-hotspot">
                  <span className="ax-nav-parent">{menu.label}</span>
                  <button className={"ax-nav-trigger" + (path.split("/")[0] === menu.page ? " ax-nav-active" : "")}
                    type="button" id={id} data-section={menu.page} aria-label={menu.label + "子菜单"}
                    aria-expanded={false} aria-controls={id + "-panel"}>
                    <span className="ax-fold-label">{menu.label}</span><span className="ax-chevron" aria-hidden="true" />
                  </button>
                </div>
                <div className="ax-menu-panel" id={id + "-panel"} role="region" aria-labelledby={id} inert>
                  <div className="ax-menu-groups">{menu.groups.map(group =>
                    <div key={group.title} className="ax-menu-group">
                      <p><span>{group.title}</span></p>
                      <div className="ax-menu-entries">{group.pages.map(page => {
                        const item = entryFor(page);
                        return <SiteLink key={page} className={"ax-menu-entry" + (item.dim ? " ax-entry-upcoming" : "")}
                          data-page={page} href={hrefFor(page)} aria-current={path === page ? "page" : undefined}>
                          <span className="ax-entry-name">{item.label}</span><span className="ax-entry-description">{item.description}</span>
                        </SiteLink>;
                      })}</div>
                    </div>
                  )}</div>
                </div>
              </div>;
            })}
            <Contact className="mobile-login" current={path === "contact"} />
          </div>
          <div className="ax-drawer-actions"><Contact className="ax-drawer-login" current={path === "contact"} /><TrialLink className="ax-drawer-start" /></div>
        </nav>
        <div className="header-actions">
          <Contact className="login" /><TrialLink className="button primary compact" />
          <button className="menu-toggle" type="button" aria-label="打开导航菜单" aria-expanded={false} aria-controls="main-nav">
            <span className="ax-menu-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
