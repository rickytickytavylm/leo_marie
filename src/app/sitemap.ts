import type { MetadataRoute } from "next";
import { guides, route } from "@/content/guides";
import { centers } from "@/content/centers";
import { origin } from "@/lib/seo";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/uchrezhdeniya/",
    ...Object.keys(centers).map((k) => "/uchrezhdeniya/" + k + "/"),
    "/blog/",
    ...guides.map(route),
    "/politika/",
  ].map((path) => ({ url: origin + path }));
}
