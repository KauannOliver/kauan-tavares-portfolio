import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjetoCard } from "@/content/tipos";
import { getCategoria } from "@/content/categorias";
import { categoryName, choose, contextName, pagePath, type Locale } from "./locale";
import { Cover, projectKind } from "./cover";

export function ProjectTile({ project, locale, index, query }: { project: ProjetoCard; locale: Locale; index: number; query?: string }) {
  const category = getCategoria(project.categorias[0])!;
  const href = pagePath(locale, "case", project.slug) + (query ? `?catalog=${encodeURIComponent(query)}` : "");
  return <article className="project-tile">
    <Cover project={project} variant={index} />
    <div className="tile-copy">
      <p className="kicker">{categoryName(locale, category.id, category.label)} · {contextName(locale, project.contexto)} · {projectKind(project, locale)}</p>
      <h2><Link href={href}>{project.nome}<ArrowUpRight aria-hidden="true" size={19} /></Link></h2>
      <p>{project.resumo}</p>
      <div className="tags">{project.tecnologias.slice(0, 3).map(item => <span key={item}>{item}</span>)}
        {project.powerBiUrl && <span>{choose(locale, "Demo Power BI", "Power BI demo")}</span>}
      </div>
      {project.links && <div className="tile-links">
        {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>}
        {project.links.demo && <a href={project.links.demo} target="_blank" rel="noopener noreferrer">{choose(locale, "Acessar aplicação", "Open app")} <ArrowUpRight size={14} /></a>}
      </div>}
    </div>
  </article>;
}
