import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { choose, pagePath, type Locale, type PageKind } from "./locale";

export function metadataFor(locale: Locale, kind: PageKind, title: string, description: string, slug?: string): Metadata {
  const url = pagePath(locale, kind, slug);
  const pt = pagePath("pt-BR", kind, slug);
  const en = pagePath("en", kind, slug);
  const fullTitle = `${title} | Kauan Tavares`;
  const query = new URLSearchParams({ lang: locale, kind });
  if (slug) query.set("slug", slug);
  const images = [{ url: `/share/card?${query}`, width: 1200, height: 630 }];
  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
    alternates: siteUrl ? { canonical: url, languages: { "pt-BR": pt, en, "x-default": pt } } : undefined,
    robots: siteUrl && process.env.VERCEL_ENV !== "preview" ? undefined : { index: false, follow: false },
    openGraph: { title: fullTitle, description, url, images, type: kind === "case" ? "article" : "website", siteName: "Kauan Tavares", locale: choose(locale, "pt_BR", "en_US"), alternateLocale: [choose(locale, "en_US", "pt_BR")] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
    icons: { icon: "/icon.png" },
  };
}
