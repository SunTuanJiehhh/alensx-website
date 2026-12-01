import type { Metadata } from "next";
import { PAGES, pageFor } from "@/content/site";
import PageShell from "@/components/PageShell";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return Object.keys(PAGES).filter(key => !("redirect" in PAGES[key as keyof typeof PAGES])).map(key => ({ slug: key.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug.join("/");
  const page = pageFor(slug);
  if (!page || !("intro" in page)) return {};
  return {
    title: page.label,
    description: page.intro,
    alternates: { canonical: "/" + slug + "/" },
    openGraph: { url: "/" + slug + "/", title: page.label + "｜AlensX", description: page.intro }
  };
}

export default async function DynamicPage({ params }: Props) {
  return <PageShell slug={(await params).slug.join("/")} />;
}
