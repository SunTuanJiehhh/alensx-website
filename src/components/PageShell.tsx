import { notFound } from "next/navigation";
import { pageFor } from "@/content/site";
import EditorialPage from "./platform/EditorialPage";
import SandboxMiniCaseDetail from "./platform/SandboxMiniCaseDetail";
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
    {page.kind === "sandboxCase" ? <SandboxMiniCaseDetail path={slug} />
      : page.kind === "legal" ? <LegalPage path={slug} title={page.title} />
      : <EditorialPage page={page} path={slug} />}
  </main>;
}
