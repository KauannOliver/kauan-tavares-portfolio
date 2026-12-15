import { Suspense } from "react";
import { categoriasAtivas, paraCard, projetosPublicados, tecnologiaContagens } from "@/lib/catalogo";
import { choose, categoryName, type Locale } from "./locale";
import { localizeProject } from "./content";
import { Explorer } from "./explorer";
import { metadataFor } from "./seo";
import { ProjectTile } from "./tile";

function copy(locale: Locale) {
  return choose(locale,
    { title: "Projetos", intro: "Explore aplicações, automações e projetos de dados por área, tecnologia ou contexto." },
    { title: "Projects", intro: "Explore applications, automations and data projects by category, technology or context." });
}
export function catalogMetadata(locale: Locale) {
  const { title, intro } = copy(locale);
  return metadataFor(locale, "catalog", title, intro);
}
export function Catalog({ locale }: { locale: Locale }) {
  const { title, intro } = copy(locale);
  const projects = projetosPublicados.map(project => paraCard(localizeProject(project, locale)));
  const categories = categoriasAtivas.map(({ id, label }) => ({ id, label: categoryName(locale, id, label) }));
  const tech = tecnologiaContagens().map(({ nome }) => nome).sort((a, b) => a.localeCompare(b, locale));
  return <main id="main" className="wrap interior">
    <div className="page-intro"><h1>{title}<b>.</b></h1><p>{intro}</p></div>
    <Suspense fallback={<div className="project-grid">{projects.map((project, index) => <ProjectTile key={project.slug} project={project} locale={locale} index={index} />)}</div>}>
      <Explorer projects={projects} categories={categories} tech={tech} locale={locale} />
    </Suspense>
  </main>;
}
