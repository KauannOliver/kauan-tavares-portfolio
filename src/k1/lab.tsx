import { estudosPowerBi, paraCard } from "@/lib/catalogo";
import { localizeProject } from "./content";
import { choose, powerBiTitle, type Locale } from "./locale";
import { metadataFor } from "./seo";
import { ProjectTile } from "./tile";

function description(locale: Locale) {
  return choose(locale,
    "Estudos de caso sobre análise de dados em logística, finanças, projetos e gestão de pessoas.",
    "Case studies in data analysis for logistics, finance, project management and people operations.");
}

export function labMetadata(locale: Locale) {
  return metadataFor(locale, "lab", powerBiTitle(locale), description(locale));
}

export function Lab({ locale }: { locale: Locale }) {
  return <main id="main" className="wrap interior">
    <div className="page-intro"><h1>{powerBiTitle(locale)}<b>.</b></h1><p>{description(locale)}</p></div>
    <div className="project-grid">{estudosPowerBi.map((source, index) =>
      <ProjectTile key={source.slug} index={index} locale={locale} project={paraCard(localizeProject(source, locale))} />
    )}</div>
  </main>;
}
