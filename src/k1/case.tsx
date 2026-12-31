import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";
import { getCategoria } from "@/content/categorias";
import { projectDetails } from "@/content/project-details";
import { getProjeto, paraCard, projetosPublicados } from "@/lib/catalogo";
import { localizeProject } from "./content";
import { choose, categoryName, contextName, pagePath, type Locale } from "./locale";
import { metadataFor } from "./seo";
import { Demo } from "./demos";
import { CopyAction } from "./actions";
import { BackLink } from "./back-link";
import { Cover, projectKind } from "./cover";
import { ProjectTile } from "./tile";
import { specialty } from "./simulation-data";

export function caseParams() {
  return projetosPublicados.map(({ slug }) => ({ slug }));
}
export function caseMetadata(locale: Locale, slug: string) {
  const source = getProjeto(slug);
  if (!source) return {};
  const project = localizeProject(source, locale);
  return metadataFor(locale, "case", project.nome, project.resumo, slug);
}
export function Case({ locale, slug }: { locale: Locale; slug: string }) {
  const source = getProjeto(slug);
  if (!source) notFound();
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const project = localizeProject(source, locale);
  const category = getCategoria(project.categorias[0])!;
  const detail = projectDetails[slug][locale];
  const position = projetosPublicados.findIndex(item => item.slug === slug);
  const adjacent = [projetosPublicados[position - 1], projetosPublicados[position + 1]];
  const related = (project.relacionados ?? []).flatMap(slug => {
    const match = getProjeto(slug);
    return match ? [localizeProject(match, locale)] : [];
  });
  const sections = [
    { id: "problema", label: local("O desafio", "The challenge"), text: project.problema },
    { id: "participacao", label: local("Minha participação", "My contribution"), text: project.participacao },
    { id: "solucao", label: local("A solução", "The solution"), text: project.solucao },
    { id: "como-foi-feito", label: local("Como foi feito", "How it was built"), text: project.comoFoiFeito },
    { id: "impacto", label: local("Impacto", "Impact"), text: project.impacto },
    { id: "aprendizado", label: local("Aprendizado", "What I learned"), text: project.aprendizado },
  ].filter(item => item.text);
  const workflow = local("Fluxo de trabalho", "Workflow");
  const applications = local("Aplicações", "Applications");
  const overview = local("Visão geral", "Overview");
  const capabilities = local("Funcionalidades", "Capabilities");
  const contents = [
    { id: "visao-geral", label: overview },
    ...sections,
    { id: "funcionalidades", label: capabilities },
    ...(project.pipeline?.length ? [{ id: "fluxo", label: workflow }] : []),
    ...(project.subcases?.length ? [{ id: "aplicacoes", label: applications }] : []),
  ];
  const external = [
    { name: "GitHub", href: project.links?.github },
    { name: local("Acessar aplicação", "Open app"), href: project.links?.demo },
    { name: local("Vídeo", "Video"), href: project.links?.video },
  ].filter(item => item.href);
  return <main id="main" className="wrap interior case-page">
    <div className="case-back"><Suspense fallback={<Link className="text-link" href={pagePath(locale, "catalog")}><ArrowLeft size={17} />{local("Todos os projetos", "All projects")}</Link>}><BackLink locale={locale} restore /></Suspense></div>
    <div className="case-hero">
      <div className="page-intro"><p className="kicker">{specialty(slug, locale) ?? categoryName(locale, category.id, category.label)} · {projectKind(project, locale)} · {contextName(locale, project.contexto)}{project.ano && ` · ${project.ano}`}</p><h1>{project.nome}</h1><p>{project.resumo}</p>
        {project.relatorioReservado && <p className="confidentiality-note">
          <LockKeyhole aria-hidden="true" size={15} />
          {local("O relatório original é reservado por confidencialidade.", "The original report is withheld for confidentiality.")}
        </p>}
        <div className="case-actions">
          {external.map(({ name, href }) => <a className="button secondary" key={name} href={href} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={17} /></a>)}
          <CopyAction locale={locale} />
        </div>
      </div>
      {specialty(slug, locale) ? <Demo slug={slug} locale={locale} /> : <Cover project={project} variant={position} />}
    </div>
    <div className="case-body">
      <div className="case-content">
        <section id="visao-geral"><h2>{overview}</h2><p>{detail.overview}</p></section>
        {sections.map(({ id, label, text }) => <section key={id} id={id}><h2>{label}</h2><p>{text}</p></section>)}
        <section id="funcionalidades">
          <h2>{capabilities}</h2>
          <ul className="case-capabilities">{detail.capabilities.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        {project.pipeline?.length ? <section id="fluxo"><h2>{workflow}</h2><ol className="case-flow">{project.pipeline.map(step => <li key={step.label}>{step.label}</li>)}</ol></section> : null}
        {project.subcases?.length ? <section id="aplicacoes"><h2>{applications}</h2>{project.subcases.map(item => <div className="subcase" key={item.titulo}><h3>{item.titulo}</h3>{item.descricao && <p>{item.descricao}</p>}</div>)}</section> : null}
      </div>
      <aside id="tecnologias" className="case-aside">
        <h2>{local("Tecnologias", "Technologies")}</h2>
        <div className="tags">{project.tecnologias.map(technology => <Link key={technology} href={`${pagePath(locale, "catalog")}?tech=${encodeURIComponent(technology)}`}>{technology}</Link>)}</div>
        {contents.length > 1 && <nav aria-label={local("Neste projeto", "In this project")} className="case-toc">{contents.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}<ArrowRight size={14} /></a>)}</nav>}
      </aside>
    </div>
    {!!related.length && <section className="section related"><h2>{local("Projetos relacionados", "Related projects")}</h2><div className="project-grid">{related.map((item, index) => <ProjectTile project={paraCard(item)} locale={locale} index={index} key={item.slug} />)}</div></section>}
    <nav className="case-pagination" aria-label={local("Navegação entre projetos", "Project navigation")}>
      {adjacent.map((item, index) => {
        if (!item) return <span key={index} />;
        const Icon = index === 0 ? ArrowLeft : ArrowRight;
        return <Link key={item.slug} href={pagePath(locale, "case", item.slug)}><Icon size={19} /><span><small>{index === 0 ? local("Anterior", "Previous") : local("Próximo", "Next")}</small>{localizeProject(item, locale).nome}</span></Link>;
      })}
    </nav>
  </main>;
}
