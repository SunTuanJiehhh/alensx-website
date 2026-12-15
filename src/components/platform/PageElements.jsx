import { Fragment } from "react";
import SiteLink from "@/components/SiteLink";
import { CONTACT_FORM_URL, LOGIN_URL, hrefFor } from "@/content/site";

export function Arrow() {
  return <span className="ax-arrow" aria-hidden="true">↗</span>;
}

export function Action({ action: [label, destination], primary = false }) {
  const style = primary || destination === LOGIN_URL ? "primary" : "secondary";
  if (!destination) {
    return <span className={"button compact " + style + " is-static"} aria-disabled="true">{label}</span>;
  }
  if (/^https?:/.test(destination)) {
    return <a className={"button compact " + style}
      href={destination} target="_blank" rel="noopener noreferrer">{label}</a>;
  }
  return <SiteLink href={hrefFor(destination)} data-page={destination}
    className={"button compact " + style}>{label}</SiteLink>;
}

export function HeadingPhrases({ text, hang = false }) {
  const phrases = text.match(/[^，]+，?/g) ?? [text];
  if (phrases.length === 1 && !hang) return text;
  return phrases.map((phrase, i) => {
    const punctuation = hang && /[，。]$/.test(phrase);
    return <Fragment key={i}>
      {hang && i > 0 && <span className="ax-phrase-gap" aria-hidden="true" />}
      <span className="ax-heading-phrase">{punctuation
        ? <>{phrase.slice(0, -1)}<span className="ax-hanging-mark">{phrase.slice(-1)}</span></>
        : phrase}</span>
    </Fragment>;
  });
}

export function PageHero({ page, hang = true }) {
  return <section className="ax-hero wrap ax-hero-text"><div className="ax-hero-copy">
    {page.eyebrow && <p className="ax-eyebrow">{page.eyebrow}</p>}
    {page.status && <p className="ax-status">{page.status}</p>}
    <h1 aria-label={hang ? page.title : undefined}><HeadingPhrases text={page.title} hang={hang} /></h1>
    <p className="ax-lead">{page.introPhrases
      ? page.introPhrases.map(part => <span className="ax-intro-phrase" key={part}>{part}</span>)
      : page.intro}</p>
  </div></section>;
}

export function SectionHead({ title, description = "" }) {
  return <div className="ax-section-head"><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function ClosingPanel({ title, intro, actions, note, links }) {
  const buttons = actions?.length
    ? actions.map((action, i) => <Action key={action[0]} action={action} primary={i === 0} />)
    : [<Action key="trial" action={["立即注册", LOGIN_URL]} />, <Action key="contact" action={["联系我们", CONTACT_FORM_URL]} />];
  return <section className="wrap cta-section"><div className="cta-panel">
    <SectionHead title={title} description={intro} />
    <div className="ax-buttons">{buttons}</div>
    {links && <nav className="case-related" aria-label="案例导航">{links.map(([label, href]) =>
      <SiteLink key={href} href={href}>{label}</SiteLink>)}</nav>}
    {note && <p className="ed-closing-note">{note}</p>}
  </div></section>;
}

export function FeatureList({ features, numbered = false }) {
  return <ol className="ax-features">{features.map(([label, description, anchor], i) =>
    <li key={label} id={anchor || undefined}>
      {numbered && <span className="ax-step-num">{String(i + 1).padStart(2, "0")}</span>}
      <div><h3>{label}</h3><p>{description}</p></div>
    </li>)}</ol>;
}

export function Definitions({ items }) {
  return <dl className="ed-definitions">{items.map(([term, value]) =>
    <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Metrics({ items }) {
  return <dl className="ed-metrics">{items.map(([value, label]) =>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Paragraphs({ items = [] }) {
  return items.map(text => <p key={text} className="ed-paragraph">{text}</p>);
}

export function ReportField({ title, report = {
  asin: "场景示例",
  metrics: [["44.2%", "提及比例"], ["11", "覆盖场景"], ["6", "缺席场景"], ["±6.1", "区间宽度"]],
  scenes: [["送礼 · 节日", 12, 24], ["厨房小家电", 9, 12], ["搬家 · 新居", 0, 8], ["一人食", 5, 8]],
  note: "「搬家 · 新居」8 个问题里一次都没有被提到"
} }) {
  return <div className="ed-report"><div className="ax-field ws-report product-media">
    <figure className="ws-sheet" aria-label={title + "示例"}>
      <figcaption className="ws-sheet-head"><span className="ui-logo" role="img" aria-label="AlensX" /><span>{title}</span><code>{report.asin}</code></figcaption>
      <dl className="ws-metrics">{report.metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="ws-scenes"><table aria-label="购买场景的提及记录">
        <thead><tr><th scope="col">{report.dimension || "购买场景"}</th><th scope="col" colSpan={2}>{report.unit || "提及 / 提问"}</th></tr></thead>
        <tbody>{report.scenes.map(([name, hit, total]) => <tr key={name}><th scope="row">{name}</th>
          <td><span className="ws-track" aria-hidden="true"><i style={{ width: (total ? Math.round(hit / total * 100) : 0) + "%" }} /></span></td>
          <td>{hit}/{total}</td></tr>)}</tbody>
      </table><p className="ws-finding">{report.note}</p></div>
    </figure>
  </div></div>;
}
