import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { PAGES } from "@/content/site";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return Object.keys(PAGES).map((key) => ({ slug: key.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug.join("/")];
  if (!page) return {};
  return { title: page.label, description: page.intro };
}

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params;
  const key = slug.join("/");
  const page = PAGES[key];
  if (!page) notFound();
  return <PageShell meta={page} slug={key} />;
}
