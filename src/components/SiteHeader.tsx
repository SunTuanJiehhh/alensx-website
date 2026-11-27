"use client";

import Link from "next/link";
import { useState } from "react";
import { entryFor, hrefFor, LOGIN_URL, NAVIGATION } from "@/content/site";

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-row wrap">
        <Link href="/" className="brand" aria-label="AlensX 首页">
          <span className="wordmark" />
        </Link>

        <nav className="main-nav" aria-label="主导航">
          {NAVIGATION.map((menu) =>
            menu.groups ? (
              <div
                key={menu.page}
                className="nav-menu"
                data-open={openMenu === menu.page}
                onMouseEnter={() => setOpenMenu(menu.page)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className="nav-trigger"
                  aria-expanded={openMenu === menu.page}
                  onClick={() => setOpenMenu(openMenu === menu.page ? null : menu.page)}
                >
                  {menu.label}
                </button>
                <div className="menu-panel">
                  {menu.groups.map((group) => (
                    <div className="menu-group" key={group.title}>
                      <b>{group.title}</b>
                      {group.pages.map((page) => {
                        const entry = entryFor(page);
                        return (
                          <Link
                            key={page}
                            href={hrefFor(page)}
                            className="menu-entry"
                            data-dim={entry.dim}
                          >
                            <span>{entry.label}</span>
                            <small>{entry.description}</small>
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={menu.page} href={hrefFor(menu.page)}>
                {menu.label}
              </Link>
            ),
          )}
        </nav>

        <div className="header-actions">
          <Link href="/contact" className="login">
            联系我们
          </Link>
          <a className="button primary compact" href={LOGIN_URL} target="_blank" rel="noopener noreferrer">
            试用 AlensX
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? "关闭导航菜单" : "打开导航菜单"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className="sr-only">菜单</span>
            ☰
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="移动端导航">
          {NAVIGATION.map((menu) =>
            menu.groups ? (
              <details key={menu.page}>
                <summary>{menu.label}</summary>
                {menu.groups.flatMap((group) =>
                  group.pages.map((page) => {
                    const entry = entryFor(page);
                    return (
                      <Link key={page} href={hrefFor(page)} className="menu-entry">
                        <span>{entry.label}</span>
                      </Link>
                    );
                  }),
                )}
              </details>
            ) : (
              <Link key={menu.page} href={hrefFor(menu.page)}>
                {menu.label}
              </Link>
            ),
          )}
          <Link href="/contact">联系我们</Link>
        </nav>
      )}
    </header>
  );
}
