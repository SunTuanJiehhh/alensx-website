"use client";

import { useState, useSyncExternalStore } from "react";

type Table = {
  title: string; columns: string[]; groups: { title: string; rows: string[][] }[];
  note?: string;
  disclosure?: { summary: string; columns: string[]; rows: string[][] };
};
const change = "alens-plan-change";

function listenPlan(update: () => void) {
  window.addEventListener(change, update);
  window.addEventListener("popstate", update);
  return () => { window.removeEventListener(change, update); window.removeEventListener("popstate", update); };
}

function listenWidth(update: () => void) {
  const mq = matchMedia("(max-width: 700px)");
  mq.addEventListener("change", update);
  return () => mq.removeEventListener("change", update);
}

function wrapPhrases(text: string) {
  const parts = text.split(/(?<=[、，])/u);
  if (parts.length === 1) return text;
  return parts.map((part, i) => <span className="ax-plan-phrase" key={i}>{part}</span>);
}

export default function PricingComparison({ table }: { table: Table }) {
  const raw = useSyncExternalStore(listenPlan, () => new URLSearchParams(location.search).get("plan") ?? "", () => "");
  const mobile = useSyncExternalStore(listenWidth, () => matchMedia("(max-width: 700px)").matches, () => false);
  // 桌面端默认不选任何一档，避免常驻高亮；手机端只显示一列，必须有默认值
  const parsed = table.columns.some((_, i) => String(i) === raw) ? Number(raw) : null;
  const selected = mobile && parsed === null ? 0 : parsed;
  const [hover, setHover] = useState<number | null>(null);
  // 手机端固定显示选中档；桌面端悬停跟随鼠标，点击可钉住
  const active = mobile ? selected : (hover ?? selected);
  const cellState = (i: number) => ({
    "data-plan-col": i,
    onClick: () => select(i),
    "data-highlight": i === active ? "" : undefined,
    "data-pinned": i === selected ? "" : undefined
  });
  function select(index: number) {
    const target = new URL(location.href);
    target.searchParams.set("plan", String(index));
    history.replaceState(history.state, "", target);
    window.dispatchEvent(new Event(change));
  }
  return <div className="ax-comparison" data-selected-plan={selected ?? undefined}>
    <div className="ax-filters ax-plan-filter" role="group" aria-label="查看套餐权益">
      {table.columns.map((name, i) => <button type="button" key={name} data-plan-select={i}
        aria-pressed={i === selected} onClick={() => select(i)}>{name}</button>)}
    </div>
    <table className="ax-plan-table" onMouseLeave={() => setHover(null)}><caption className="sr-only">{table.title}</caption>
      <thead><tr><th scope="col">权益</th>{table.columns.map((name, i) =>
        <th scope="col" key={name} {...cellState(i)} onMouseEnter={() => setHover(i)}>
              <button type="button" aria-pressed={i === selected}>{name}</button>
            </th>)}</tr></thead>
      {table.groups.map(group => <tbody key={group.title}><tr className="ax-plan-group">
        <th scope="rowgroup" colSpan={mobile ? 2 : table.columns.length + 1}>{group.title}</th></tr>
        {group.rows.map(([name, ...values]) => <tr key={name}><th scope="row">{wrapPhrases(name)}</th>
          {values.map((value, i) => <td key={i} {...cellState(i)} onMouseEnter={() => setHover(i)}>{wrapPhrases(value)}</td>)}</tr>)}
      </tbody>)}
    </table>
    {table.note && <p className="ax-plan-note">{table.note}</p>}
    {table.disclosure && <details className="ax-plan-more" open>
      <summary>{table.disclosure.summary}<i aria-hidden="true" /></summary>
      <div className="ax-comparison ax-plan-more-body">
        <table className="ax-plan-table" onMouseLeave={() => setHover(null)}><caption className="sr-only">{table.disclosure.summary}</caption>
          <thead><tr><th scope="col">权益</th>{table.disclosure.columns.map((name, i) =>
            <th scope="col" key={name} {...cellState(i)} onMouseEnter={() => setHover(i)}>
              <button type="button" aria-pressed={i === selected}>{name}</button>
            </th>)}</tr></thead>
          <tbody>{table.disclosure.rows.map(([name, ...values]) => <tr key={name}>
            <th scope="row">{wrapPhrases(name)}</th>
            {values.map((value, i) => <td key={i} {...cellState(i)} onMouseEnter={() => setHover(i)}>{wrapPhrases(value)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>}
  </div>;
}
