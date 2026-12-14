"use client";

import { useEffect } from "react";
import SiteLink from "@/components/SiteLink";

export default function LegacyPlatform() {
  useEffect(() => {
    const [raw, options = ""] = location.hash.slice(1).split("?");
    const path = raw.replace(/^\/+|\/+$/g, "") || "products/workspace";
    const knownFormat = /^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(path);
    const target = new URL(knownFormat ? "/" + path : "/page-not-found", location.origin);
    target.search = location.search;
    const params = new URLSearchParams(options);
    const section = params.get("section");
    if (section) target.hash = section;
    const plan = params.get("plan");
    if (plan !== null) target.searchParams.set("plan", plan);
    location.replace(target.href);
  }, []);
  return <main className="wrap ax-section" id="platform-main"><SiteLink href="/products/workspace">进入工作台</SiteLink></main>;
}
