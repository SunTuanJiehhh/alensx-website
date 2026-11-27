import Link from "next/link";
import { entryFor, FOOTER_GROUPS, hrefFor } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div className="footer-grid">
        <div>
          <Link href="/" className="brand" aria-label="AlensX 首页">
            <span className="wordmark" />
          </Link>
          <p>AlensX，面向亚马逊卖家的 AEO 产品。</p>
          <a
            className="aift-link"
            href="https://hkaift.com/about-us/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/aift.png" width={35} height={32} loading="lazy" alt="" />
            来自 AIFT 的研究与应用
          </a>
        </div>
        {FOOTER_GROUPS.map((group) => (
          <div key={group.title}>
            <b>{group.title}</b>
            {group.pages.map((page) => (
              <Link key={page} href={hrefFor(page)}>
                {entryFor(page).label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 AlensX · by AIFT</span>
        <span>内容审阅版</span>
        <Link href="/contact">联系我们</Link>
      </div>
    </footer>
  );
}
