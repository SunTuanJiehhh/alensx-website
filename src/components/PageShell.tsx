import { notFound, permanentRedirect } from "next/navigation";
import { hrefFor, pageFor } from "@/content/site";
import EditorialPage from "./platform/EditorialPage";
import { McpPage, PluginPage, WorkspacePage } from "./platform/ProductPages";

export default function PageShell({ slug }: { slug: string }) {
  const page = pageFor(slug);
  if (!page) notFound();
  if ("redirect" in page) permanentRedirect(hrefFor(page.redirect, page.section));
  let body;
  switch (page.kind) {
    case "workspace": body = <WorkspacePage page={page} />; break;
    case "plugin": body = <PluginPage page={page} />; break;
    case "mcp": body = <McpPage page={page} />; break;
    default: body = <EditorialPage page={page} path={slug} />;
  }
  return <main id="platform-main" tabIndex={-1}>{body}</main>;
}
