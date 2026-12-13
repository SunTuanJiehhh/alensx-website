"use client";

import { useState } from "react";
import Image from "next/image";
import SiteLink from "../SiteLink";

export function ProductTabs({ items }: { items: string[][] }) {
  const [index, setIndex] = useState(0);
  const [label, description, photo, link] = items[index];
  return <div className="product-tabs">
    <div className="case-tabs" role="group" aria-label="切换功能预览">
      {items.map(([name], i) => <button key={name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{name}</button>)}
    </div>
    <div aria-live="polite"><p>{description} {link && <SiteLink className="ax-text-link" href={"/products/" + link}>查看报告详情 →</SiteLink>}</p>
      <div className="product-image"><Image unoptimized src={"/assets/" + photo + ".webp"} alt={label + "实机预览（脱敏）"} width={1660} height={800} /></div>
    </div>
  </div>;
}

export function Quadrants({ items }: { items: string[][] }) {
  const [selected, setSelected] = useState(0);
  return <div className="quadrant">
    <div className="quad-y">声明准确性 / 证据强度 ↑</div>
    <div className="quad-grid">{items.map(([name], i) =>
      <button type="button" key={name} aria-pressed={i === selected} onClick={() => setSelected(i)}>
        {name}<span aria-hidden="true"><i /><i /><i /></span>
      </button>)}</div>
    <div className="quad-x">AI 可见性 →</div>
    <p aria-live="polite"><strong>{items[selected][0]}</strong>{items[selected][1]}</p>
  </div>;
}
