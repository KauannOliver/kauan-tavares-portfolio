import type { MetadataRoute } from "next";
import { projetosPublicados } from "@/lib/catalogo";
import { siteUrl } from "@/lib/seo";
import { pagePath, type PageKind } from "@/k1/locale";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl;
  if (!origin || process.env.VERCEL_ENV === "preview") return [];
  const pages: [PageKind, string?][] = [["home"], ["catalog"], ["lab"], ...projetosPublicados.map(({ slug }): [PageKind, string] => ["case", slug])];
  return pages.flatMap(([kind, slug]) => {
    const pt = kind === "home" ? origin : origin + pagePath("pt-BR", kind, slug);
    const en = origin + pagePath("en", kind, slug);
    return [pt, en].map(url => ({ url, alternates: { languages: { "pt-BR": pt, en, "x-default": pt } } }));
  });
}
