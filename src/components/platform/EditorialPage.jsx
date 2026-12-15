import { Fragment } from "react";
import Image from "next/image";
import { CONTACT_FORM_URL, NAVIGATION, hrefFor } from "@/content/site";
import { editorial } from "@/content/editorial";
import SiteLink from "@/components/SiteLink";
import { Action, Arrow, ClosingPanel, Definitions, Metrics, PageHero, Paragraphs, ReportField, SectionHead } from "./PageElements";
import CaseFilter from "./CaseFilter";
import SandboxMiniCaseOverview from "./SandboxMiniCaseOverview";
import TrialForm from "../TrialForm";
import { ProductShowcase, ReportLinks } from "./ProductShowcase";
import PricingComparison from "./PricingComparison";

function EntryLink({ item }) {
  const content = <><div className="ed-entry-title"><h3>{item.title}</h3>
    {item.status && <small>{item.status}</small>}</div><p>{item.intro}</p>
    <span className="ed-entry-action">{item.action}{!item.action.endsWith("→") && <> <Arrow /></>}</span></>;
  if (/^https?:\/\//.test(item.route)) {
    return <a className="ed-entry" href={item.route} target="_blank" rel="noopener noreferrer">{content}</a>;
  }
  return <SiteLink className="ed-entry" href={hrefFor(item.route)}>{content}</SiteLink>;
}

function Directory({ section }) {
  const links = items => items.map(item => <EntryLink key={item.route} item={item} />);
  if (section.title) return <div className="ed-index">{links(section.items)}</div>;
  return NAVIGATION.find(menu => menu.page === "resources").groups.map(group =>
    <div key={group.title} className="ed-library"><h2>{group.title}</h2><div>
      {links(section.items.filter(item => group.pages.includes(item.route)))}</div></div>);
}

function CaseIndex({ items }) {
  return <CaseFilter sandbox={<SandboxMiniCaseOverview library />} count={items.length}><div className="ed-pair">{items.map(item =>
    <SiteLink key={item.route} className="ed-case-link" href={hrefFor(item.route)}><div className="ed-case-cover">
      <Image unoptimized src={"/assets/" + (item.photo || "case-storage.svg")}
        width={520} height={400} alt={item.category} /></div>
      <small>{item.category}</small><h3>{item.title}</h3><p>{item.intro}</p>
      <span className="ed-entry-action">{item.action} <Arrow /></span>
    </SiteLink>)}</div></CaseFilter>;
}

function Plans({ section }) {
  return <><div className="ax-plans">{section.items.map(plan => <article key={plan.name} className={"ax-plan" + (plan.badge ? " ed-featured-plan" : "")}>
    <div className="ed-plan-heading"><h3>{plan.name}</h3>{plan.badge && <small>{plan.badge}</small>}</div>
    <p>{plan.note}</p><div className="ax-price">{plan.fee}<span>{plan.unit}</span></div>
    <ul>{plan.items.map(value => <li key={value}>{value}</li>)}</ul><Action action={plan.action} primary />
  </article>)}</div><p className="ed-footnote">{section.note}</p></>;
}

function Comparison({ section }) {
  const rowHead = section.items.some(row => row.length > section.columns.length);
  return <table className="ed-shift"><thead><tr>{rowHead && <th scope="col" />}
    {section.columns.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
    <tbody>{section.items.map((row, i) => <tr key={i}>{rowHead && <th scope="row">{row[0]}</th>}
      {(rowHead ? row.slice(1) : row).map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody></table>;
}

function Lab({ section }) {
  return <><div className="ed-lab"><div><SectionHead title={section.title} description={section.intro} /><Paragraphs items={section.paragraphs} />
    </div>
    <figure><Image unoptimized src={"/assets/" + (section.photo || "lab-group.webp")} width={1296} height={796} alt="实验室研究团队" /></figure></div></>;
}

function Contact({ section }) {
  const [label, destination] = section.action;
  const [before, after] = section.note.split(label);
  return <><div className="ed-pair ed-contact">{section.items.map(item =>
    <article key={item.title}><h2>{item.title}</h2><p>{item.intro}</p>
      <a className="ax-text-link" href={item.action[1]}>{item.action[0]} <Arrow /></a></article>)}</div>
    <p className="ed-footnote">{before}<SiteLink data-page={destination} href={hrefFor(destination)}>{label}</SiteLink>{after}</p></>;
}

function ContentBlock({ section: s }) {
  switch (s.layout) {
    case "directory":
      return <Directory section={s} />;
    case "terms":
    case "caseStory":
    case "definitions":
      return <Definitions items={s.items} />;
    case "steps":
      return <ol className="ed-steps" role="list">{s.items.map(([name, value], i) =>
        <li key={name}><span className="ed-step-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{value}</p></li>)}</ol>;
    case "notes":
      return <div className="ed-notes">{s.items.map(([name, value]) => <div key={name}><h3>{name}</h3><p>{value}</p></div>)}</div>;
    case "scope":
      return <div className="ed-pair ed-scope">{s.items.map(([name, items]) => <div key={name}><h3>{name}</h3>
        <ul>{items.map(value => <li key={value}>{value}</li>)}</ul></div>)}</div>;
    case "faq":
      return <div className="ax-faqs">{s.items.map(([q, a]) => <details key={q}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>)}</div>;
    case "reading":
      return <Paragraphs items={s.paragraphs} />;
    case "quote":
      return <figure className="ed-quote"><blockquote>{s.text}</blockquote><figcaption>{s.by}</figcaption></figure>;
    case "sandbox":
      return <SandboxMiniCaseOverview />;
    case "caseChart":
      return <><figure className="ranking">{s.items.map(([label, value]) =>
        <div key={label} className="chart-row"><span>{label}</span>
          <i><b style={{ width: value / (s.maximum || Math.max(...s.items.map(row => row[1]))) * 100 + "%" }} /></i>
          <strong>{value.toLocaleString("en-US")}</strong>
        </div>)}</figure><p className="ed-footnote">{s.note}</p></>;
    case "shot":
      return <figure className="product-image"><Image unoptimized src={"/assets/" + s.photo + ".webp"} alt={s.title + "（脱敏实机）"} width={1660} height={328} /></figure>;
    case "ranking":
      return <Definitions items={s.items.map(([label, amount, count, next]) =>
        [label, `${amount.toLocaleString("en-US")} · ${count} 个 ASIN。${next}`])} />;
    case "listing": {
      const L = s.listing;
      return <>
        {L && <div className={"ed-listing" + (s.remedies ? "" : " ed-listing-solo")}>
          <figure className="ed-listing-card">
            <figcaption>{L.caption}</figcaption>
            <dl>{L.rows.map(([label, text]) =>
              <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
          </figure>
          {s.remedies && <div className="ed-listing-side">
            <h3>{s.remedies.title}</h3>
            <ol>{s.remedies.items.map(([name, text]) =>
              <li key={name}><h4>{name}</h4><p>{text}</p></li>)}</ol>
          </div>}
        </div>}
        {s.qa && <table className="ed-shift ed-listing-qa"><caption className="sr-only">{s.qa.title}</caption>
          <thead><tr>{s.qa.columns.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
          <tbody>{s.qa.rows.map((row, i) => <tr key={i}>{row.map((cell, j) =>
            j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>}
      </>;
    }
    case "metrics":
      return <Metrics items={s.items} />;
    case "breakdown": {
      const total = s.items.reduce((sum, item) => sum + item.value, 0);
      return <>
        <div className="ed-breakdown">
          <div className="ed-breakdown-bar" role="img"
            aria-label={s.items.map(item => item.label + " " + item.value + " 个").join("，")}>
            {s.items.map(item => <span key={item.label} data-tone={item.tone} style={{ flexGrow: item.value }} />)}
          </div>
          <ul className="ed-breakdown-legend">
            {s.items.map(item => <li key={item.label} data-tone={item.tone}>
              <b>{item.label} · {item.value} 条</b>
              <span>{item.note}</span>
              <em>{(item.value / total * 100).toFixed(1)}%</em></li>)}
          </ul>
        </div>
        {s.note && <p className="ed-footnote">{s.note}</p>}
      </>;
    }
    case "comparison":
      return <><Comparison section={s} />
        {s.note && <p className="ed-footnote">{s.note}</p>}</>;
    case "caseIndex":
      return <CaseIndex items={s.items} />;
    case "categoryPhoto": {
      const photo = s.photo || "case-cooker.svg";
      const [width, height] = [520, 400];
      return <figure className="ed-category-photo"><Image unoptimized src={"/assets/" + photo} width={width} height={height} alt={s.alt} /></figure>;
    }
    case "lab":
      return <Lab section={s} />;
    case "faculty":
      return <div className="ed-faculty">{s.people.map(person => <article key={person.image}>
        <Image unoptimized src={"/assets/" + person.image} width={960} height={1200} alt={person.name} />
        <div><small>{person.title}</small><h3>{person.name}</h3><p>{person.note}</p></div></article>)}</div>;
    case "organisations":
      return <><div className="ed-orgs">{s.items.map(([role, name, detail], i) => <article key={name}>
        <div className="ed-org-mark">{i === 2 ? <span className="wordmark" aria-label="AlensX" /> :
          <Image unoptimized src={i === 0 ? "/assets/aift.svg" : "/assets/tolo.svg"} width={i === 0 ? 180 : 672} height={i === 0 ? 165 : 90} alt={name} />}</div>
        <small>{role}</small><h3>{name}</h3><p>{detail}</p></article>)}</div><p className="ed-footnote">{s.note}</p></>;
    case "paths":
      return <div className="ed-pair ed-paths">{s.items.map(item => <EntryLink key={item.route} item={item} />)}</div>;
    case "plans":
      return <Plans section={s} />;
    case "pricingTable":
      return <PricingComparison table={s} />;
    case "contact":
      return <Contact section={s} />;
    default:
      throw new Error("未知的页面内容类型 " + s.layout);
  }
}

function EditorialSection({ section }) {
  if (section.layout === "closing") return <ClosingPanel title={section.title} intro={section.intro} actions={section.actions} note={section.note} links={section.links} />;
  const heading = section.title && section.layout !== "lab" && <SectionHead title={section.title} description={section.intro} />;
  const actions = section.actions && <div className="ax-buttons">{section.actions.map((action, i) =>
    <Action key={action[0]} action={action} primary={i === 0} />)}</div>;
  if (section.layout === "reportAside") {
    return <section className="wrap ed-block ed-aside"><div>{heading}<Paragraphs items={section.paragraphs} />{actions}</div><ReportField title={section.report} /></section>;
  }
  return <section className={"wrap ed-block ed-" + section.layout + "-section"} id={section.id}>
    <div className="ed-inner">{heading}<ContentBlock section={section} />{actions}</div>
  </section>;
}

export default function EditorialPage({ page, path }) {
  const primary = ["resources", "about", "pricing"].includes(path);
  const category = path.startsWith("products/") ? "ed-product" : primary ? "ed-primary" : "ed-reader";
  const sandbox = path === "products/test-drive";
  const probe = path === "products/probe";
  const report = path.endsWith("-report");
  const faq = editorial[path].find(section => section.layout === "faq");
  return <article className={"ed-page " + category} data-route={path}>
    {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.items.map(([name, text]) => ({
        "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text }
      }))
    }).replaceAll("<", "\\u003c") }} />}
    <PageHero page={page} hang={!primary && category !== "ed-product"} />
    {category === "ed-product" && <ProductShowcase path={path} sections={editorial[path]} />}
    {probe && <div className="quick-probe wrap"><TrialForm /></div>}
    {sandbox && <div className="wrap ax-buttons sandbox-actions"><Action action={["预约品类沙盒", CONTACT_FORM_URL]} primary />
      <a className="button secondary compact" href="#sandbox-cases">看 6 个实战迷你案例 ↓</a></div>}
    {editorial[path].map((section, i) => section.layout === "closing" && report
      ? <Fragment key="closing"><ReportLinks path={path} /><EditorialSection section={section} /></Fragment>
      : <EditorialSection key={section.id || i} section={section} />)}
  </article>;
}
