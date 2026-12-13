"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { sandboxCases } from "@/content/sandbox-cases";

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("case-filter", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("case-filter", update);
  };
}

export default function CaseFilter({ sandbox, children, count }: { sandbox: ReactNode; children: ReactNode; count: number }) {
  const raw = useSyncExternalStore(subscribe, () => new URLSearchParams(location.search).get("type"), () => null);
  const active = raw === "sandbox" || raw === "single" ? raw : "all";
  const tabs = [["all", "全部", count + sandboxCases.length], ["sandbox", "沙盒推演 Sandbox", sandboxCases.length], ["single", "单品诊断", count]] as const;
  return <>
    <div className="case-tabs" role="group" aria-label="案例类型">{tabs.map(([type, label, size]) =>
      <button type="button" key={type} aria-pressed={type === active} onClick={() => {
        if (active === type) return;
        const url = new URL(location.href);
        if (type === "all") url.searchParams.delete("type");
        else url.searchParams.set("type", type);
        url.hash = "";
        history.pushState(null, "", url);
        window.dispatchEvent(new Event("case-filter"));
      }}>{label} ({size})</button>)}</div>
    <div hidden={active === "single"}>{sandbox}</div>
    <section className="diagnostics" hidden={active === "sandbox"}><h2>单品诊断案例</h2>{children}</section>
  </>;
}
