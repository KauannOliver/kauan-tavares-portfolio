import { dashboards } from "@/lib/catalogo";
import { DashboardLauncher } from "@/components/dashboards/DashboardLauncher";
import { localizeProject } from "./content";
import { choose, type Locale } from "./locale";
import { metadataFor } from "./seo";
import { ProjectVisual } from "./visuals";

function copy(locale: Locale) {
  return choose(locale,
    { title: "Laboratório de dados", intro: "Explore painéis públicos de Power BI com dados fictícios. Os relatórios abrem sob demanda e podem ser visualizados diretamente no Power BI." },
    { title: "Data lab", intro: "Explore public Power BI dashboards using fictional data. Reports load on demand and can also be viewed directly in Power BI." });
}
export function labMetadata(locale: Locale) {
  const { title, intro } = copy(locale);
  return metadataFor(locale, "lab", title, intro);
}
export function Lab({ locale }: { locale: Locale }) {
  const { title, intro } = copy(locale);
  return <main id="main" className="wrap interior">
    <div className="page-intro"><p className="kicker">Power BI</p><h1>{title}<b>.</b></h1><p>{intro}</p>
      {locale === "en" && <p className="lab-locale-note">Reports may appear in Portuguese.</p>}
    </div>
    <div className="project-grid lab-grid">
      {dashboards.map((source, index) => {
        const project = localizeProject(source, locale);
        const name = project.nome.replace(/^DEMO - /, "");
        return <article className="project-tile" key={project.slug}>
          <ProjectVisual category="power-bi" variant={index} />
          <div className="tile-copy"><h2>{name}</h2><p>{project.resumo}</p><DashboardLauncher nome={name} url={project.powerBiUrl!} locale={locale} /></div>
        </article>;
      })}
    </div>
  </main>;
}
