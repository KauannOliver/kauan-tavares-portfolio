export type Locale = "pt-BR" | "en";
export type PageKind = "home" | "catalog" | "lab" | "case";
export const choose = <T>(locale: Locale, pt: T, en: T) => locale === "en" ? en : pt;
export const otherLocale = (locale: Locale): Locale => choose(locale, "en", "pt-BR");
export function pagePath(locale: Locale, kind: PageKind, slug?: string) {
  const pt = { home: "/", catalog: "/projetos", lab: "/dashboards", case: "/projeto" };
  const en = { home: "/en", catalog: "/en/projects", lab: "/en/dashboards", case: "/en/project" };
  return choose(locale, pt, en)[kind] + (kind === "case" && slug ? "/" + slug : "");
}
export function pageInfo(path: string): [PageKind, string?] {
  const slug = path.match(/^\/(?:projeto|en\/project)\/([^/]+)$/)?.[1];
  if (slug) return ["case", slug];
  if (path === "/projetos" || path === "/en/projects") return ["catalog"];
  if (path === "/dashboards" || path === "/en/dashboards") return ["lab"];
  return ["home"];
}
export function categoryName(locale: Locale, id: string, label: string) {
  return id === "bots-ia" ? choose(locale, "Bots & IA", "Bots & AI") : label;
}
export const contextName = (locale: Locale, context: string) =>
  context === "corporativo" ? choose(locale, "Corporativo", "Corporate") : choose(locale, "Pessoal", "Personal");

export const powerBiTitle = (locale: Locale) =>
  choose(locale, "Estudos de Power BI", "Power BI case studies");
