"use client";

import { Grid2X2, List, Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import type { CategoriaId, ProjetoCard } from "@/content/tipos";
import { filtrarProjetos } from "@/lib/filtros";
import { choose, pagePath, type Locale } from "./locale";
import { ProjectTile } from "./tile";

export function Explorer({ projects, categories, tech, locale }: {
  projects: ProjetoCard[];
  categories: { id: CategoriaId; label: string }[];
  tech: string[];
  locale: Locale;
}) {
  const params = useSearchParams();
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const currentCategory = params.get("category");
  const category = categories.find(item => item.id === currentCategory)?.id ?? "todos";
  const currentContext = params.get("context");
  const context = currentContext === "pessoal" || currentContext === "corporativo" ? currentContext : "todos";
  const technology = tech.find(item => item.toLowerCase() === params.get("tech")?.toLowerCase()) ?? "";
  const query = (params.get("q") ?? "").slice(0, 120);
  const list = params.get("view") === "list";
  const requestedAccess = params.get("access");
  const access = requestedAccess === "github" || requestedAccess === "demo" ? requestedAccess : "";
  const shown = filtrarProjetos(projects, { categoria: category, contexto: context, tecnologia: technology, busca: query })
    .filter(project => !access || project.links?.[access]);
  const filtered = access !== "" || category !== "todos" || context !== "todos" || technology !== "" || query !== "";

  function update(key: string, value: string, replace = false) {
    const next = new URL(window.location.href);
    if (value) next.searchParams.set(key, value);
    else next.searchParams.delete(key);
    if (replace) window.history.replaceState(null, "", next);
    else window.history.pushState(null, "", next);
  }
  function clear() {
    const path = pagePath(locale, "catalog");
    window.history.pushState(null, "", path + (list ? "?view=list" : ""));
  }
  return <>
    <div className="filter-panel">
      <label className="project-search">
        <Search size={20} />
        <input type="search" aria-label={local("Buscar projetos", "Search projects")} placeholder={local("Buscar projetos ou tecnologias", "Search projects or technologies")} value={query} maxLength={120} onChange={event => update("q", event.target.value, true)} />
      </label>
      <div className="filter-controls">
        <label><span>{local("Categoria", "Category")}</span><select value={category === "todos" ? "" : category} onChange={event => update("category", event.target.value)}><option value="">{local("Todas", "All")}</option>{categories.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <label><span>{local("Contexto", "Context")}</span><select value={context === "todos" ? "" : context} onChange={event => update("context", event.target.value)}><option value="">{local("Todos", "All")}</option><option value="corporativo">{local("Corporativo", "Corporate")}</option><option value="pessoal">{local("Pessoal", "Personal")}</option></select></label>
        <label><span>{local("Tecnologia", "Technology")}</span><select value={technology} onChange={event => update("tech", event.target.value)}><option value="">{local("Todas", "All")}</option>{tech.map(value => <option key={value}>{value}</option>)}</select></label>
        <label><span>{local("Acesso", "Access")}</span><select value={access} onChange={event => update("access", event.target.value)}>
          <option value="">{local("Todos", "All")}</option>
          <option value="github">{local("Código público", "Public code")}</option>
          <option value="demo">{local("Aplicação online", "Live app")}</option>
        </select></label>
      </div>
    </div>
    <div className="results-toolbar">
      <div><SlidersHorizontal aria-hidden="true" size={17} /><span role="status">{shown.length} {shown.length === 1 ? local("projeto encontrado", "project found") : local("projetos encontrados", "projects found")}</span>
        {filtered && <button type="button" className="clear-button" onClick={clear}><X size={15} />{local("Limpar filtros", "Clear filters")}</button>}
      </div>
      <div className="view-toggle" aria-label={local("Visualização", "View")} role="group">
        <button className="tool" type="button" aria-pressed={!list} aria-label={local("Grade", "Grid")} onClick={() => update("view", "")}><Grid2X2 size={17} /></button>
        <button className="tool" type="button" aria-pressed={list} aria-label={local("Lista", "List")} onClick={() => update("view", "list")}><List size={19} /></button>
      </div>
    </div>
    {shown.length ? <div className={`project-grid${list ? " as-list" : ""}`}>{shown.map((project, index) => <ProjectTile key={project.slug} project={project} locale={locale} index={index} query={params.toString()} />)}</div> :
      <div className="empty-state"><Search size={28} /><h2>{local("Nenhum projeto encontrado", "No projects found")}</h2><p>{local("Experimente outro termo ou remova um filtro.", "Try another search term or remove a filter.")}</p><button className="button secondary" type="button" onClick={clear}>{local("Limpar filtros", "Clear filters")}</button></div>}
  </>;
}
