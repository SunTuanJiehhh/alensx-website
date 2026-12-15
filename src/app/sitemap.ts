import type { MetadataRoute } from "next";
import { PAGES } from "@/content/site";
import { SITE_URL } from "@/content/urls";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL + "/" }, ...Object.entries(PAGES)
    .filter(([, page]) => !("redirect" in page))
    .map(([path]) => ({ url: SITE_URL + "/" + path + "/" }))];
}
