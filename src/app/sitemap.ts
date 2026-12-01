import type { MetadataRoute } from "next";
import { site, systems } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL || site.defaultOrigin;
  return [
    { url: origin + "/" },
    ...systems.map((s) => ({ url: origin + "/work/" + s.slug + "/" })),
  ];
}
