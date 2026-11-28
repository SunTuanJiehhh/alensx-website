import type { ReactNode } from "react";
import SiteDocument, { siteMetadata, siteViewport } from "@/app/SiteDocument";
import "@/styles/home-entry.css";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function HomeLayout({ children }: { children: ReactNode }) {
  return <SiteDocument home>{children}</SiteDocument>;
}
