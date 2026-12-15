"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { choose, pagePath, type Locale } from "./locale";

export function BackLink({ locale, restore = false }: { locale: Locale; restore?: boolean }) {
  const params = useSearchParams();
  const query = new URLSearchParams(restore ? params.get("catalog") ?? "" : "");
  const allowed = new URLSearchParams();
  for (const key of ["category", "context", "tech", "access", "q", "view"]) {
    const value = query.get(key);
    if (value) allowed.set(key, value.slice(0, 120));
  }
  const suffix = allowed.size ? `?${allowed}` : "";
  return <Link href={pagePath(locale, "catalog") + suffix} className="text-link"><ArrowLeft size={17} />{choose(locale, "Todos os projetos", "All projects")}</Link>;
}
