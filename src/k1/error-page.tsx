import Link from "next/link";
import { choose, pagePath, type Locale } from "./locale";

export function Missing({ locale }: { locale: Locale }) {
  return <main id="main" className="wrap interior"><div className="page-intro">
    <p className="kicker">404</p><h1>{choose(locale, "Página não encontrada", "Page not found")}</h1>
    <p>{choose(locale, "O endereço pode ter mudado. Explore o catálogo para encontrar um projeto.", "This address may have changed. Try the catalog to find a project.")}</p>
    <Link className="button primary" href={pagePath(locale, "catalog")}>{choose(locale, "Ver projetos", "Browse projects")}</Link>
  </div></main>;
}
