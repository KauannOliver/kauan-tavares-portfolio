import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjetoCard } from "@/content/tipos";
import { getCategoria } from "@/content/categorias";
import { categoryName, choose, contextName, pagePath, type Locale } from "./locale";
import { ProjectVisual } from "./visuals";

export function ProjectTile({ project, locale, index, query }: { project: ProjetoCard; locale: Locale; index: number; query?: string }) {
  const category = getCategoria(project.categorias[0])!;
  const href = pagePath(locale, "case", project.slug) + (query ? `?catalog=${encodeURIComponent(query)}` : "");
  return <article className="project-tile">
    <ProjectVisual category={category.id} variant={index} />
    <div className="tile-copy">
      <p className="kicker">{categoryName(locale, category.id, category.label)} · {contextName(locale, project.contexto)}</p>
      <h2><Link href={href}>{project.nome}<ArrowUpRight aria-hidden="true" size={19} /></Link></h2>
      <p>{project.resumo}</p>
      <div className="tags">{project.tecnologias.slice(0, 3).map(item => <span key={item}>{item}</span>)}
        {project.powerBiUrl && <span>{choose(locale, "Demo Power BI", "Power BI demo")}</span>}
      </div>
    </div>
  </article>;
}
