import type { ReactNode } from "react";
import SiteDocument, { siteMetadata, siteViewport } from "@/app/SiteDocument";
import "@/styles/content-entry.css";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function ContentLayout({ children }: { children: ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>;
}
