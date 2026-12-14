import { notFound } from "next/navigation";
import { pageFor } from "@/content/site";
import EditorialPage from "./platform/EditorialPage";
import { WorkspacePage, PluginPage, McpPage } from "./platform/ProductPages";
import LegalPage from "./platform/LegalPage";
import LegacyLink from "./LegacyLink";

export default function PageShell({ slug }: { slug: string }) {
  const page = pageFor(slug);
  if (!page) notFound();
  if ("redirect" in page) {
    const href = "/" + page.redirect + "/" + (page.section ? "#" + page.section : "");
    return <LegacyLink href={href} label={page.label} />;
  }
  return <main id="platform-main" tabIndex={-1}>
    {page.kind === "workspace" ? <WorkspacePage page={page} />
      : page.kind === "plugin" ? <PluginPage page={page} />
      : page.kind === "mcp" ? <McpPage page={page} />
      : page.kind === "legal" ? <LegalPage path={slug} title={page.title} />
      : <EditorialPage page={page} path={slug} />}
  </main>;
}
