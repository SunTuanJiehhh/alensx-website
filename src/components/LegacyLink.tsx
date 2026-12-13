"use client";

import { useEffect } from "react";
import SiteLink from "./SiteLink";

export default function LegacyLink({ href, label }: { href: string; label: string }) {
  useEffect(() => {
    const target = new URL(href, location.origin);
    target.search = location.search;
    if (!target.hash) target.hash = location.hash;
    location.replace(target.href);
  }, [href]);
  return <main id="platform-main" className="wrap ax-section"><SiteLink href={href}>{label} →</SiteLink></main>;
}
