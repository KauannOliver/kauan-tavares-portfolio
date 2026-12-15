import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  const published = siteUrl && process.env.VERCEL_ENV !== "preview";
  return {
    rules: {
      userAgent: "*",
      ...(published ? { allow: "/" } : { disallow: "/" }),
    },
    ...(published ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
