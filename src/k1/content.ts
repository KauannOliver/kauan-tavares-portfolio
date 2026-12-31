import type { Projeto } from "@/content/tipos";
import { perfil } from "@/content/perfil";
import { english } from "@/content/projects-en";
import { projectDetails } from "@/content/project-details";
import { projetosPublicados } from "@/lib/catalogo";
import { choose, type Locale } from "./locale";

export function localizeProject(project: Projeto, locale: Locale): Projeto {
  if (locale === "pt-BR") return project;
  const entry = english[project.slug];
  if (!entry) throw new Error(`Missing English project: ${project.slug}`);
  return {
    ...project,
    ...entry.story,
    nome: entry.name,
    resumo: entry.summary,
    pipeline: project.pipeline?.map((step, i) => ({ ...step, label: entry.steps![i] })),
    subcases: entry.examples?.map(([titulo, descricao]) => ({ titulo, descricao })),
  };
}

export function validateEnglish() {
  const errors: string[] = [];
  const prose = ["participacao", "problema", "solucao", "comoFoiFeito", "impacto", "aprendizado"] as const;
  for (const project of projetosPublicados) {
    const details = projectDetails[project.slug];
    for (const locale of ["pt-BR", "en"] as const) {
      const detail = details?.[locale];
      if (!detail?.overview.trim() || detail.capabilities.length !== 3 ||
        detail.capabilities.some(item => !item.trim()) || new Set(detail.capabilities).size !== 3) {
        errors.push(`Detalhamento incompleto em ${locale}: ${project.slug}`);
      }
    }
    if (!project.participacao?.trim() || !project.pipeline?.length || project.pipeline.some(step => !step.label.trim())) {
      errors.push(`Participação ou fluxo ausente: ${project.slug}`);
    }
    const entry = english[project.slug];
    if (!entry?.name.trim() || !entry.summary.trim()) {
      errors.push(`Tradução incompleta: ${project.slug}`);
      continue;
    }
    if (prose.some(key => Boolean(project[key]) !== Boolean(entry.story?.[key]?.trim()))) {
      errors.push(`Seções divergentes em inglês: ${project.slug}`);
    }
    if ((entry.steps?.length ?? 0) !== (project.pipeline?.length ?? 0) || entry.steps?.some(step => !step.trim())) {
      errors.push(`Etapas divergentes em inglês: ${project.slug}`);
    }
    if ((entry.examples?.length ?? 0) !== (project.subcases?.length ?? 0) ||
      entry.examples?.some(([title, description], i) => !title.trim() || Boolean(description.trim()) !== Boolean(project.subcases?.[i]?.descricao.trim()))) {
      errors.push(`Subcasos divergentes em inglês: ${project.slug}`);
    }
    if (project.metricas?.length) errors.push(`Adicionar suporte a métricas traduzidas: ${project.slug}`);
  }
  return errors;
}

const timeline = [
  ["First steps in technology", "Started programming and learning how systems work."],
  ["Software development", "Worked more deeply with applications and databases."],
  ["Business operations", "Started working on operational problems inside a business."],
  ["Data and business intelligence", "Built dashboards, data models and visual explanations."],
  ["Process automation", "Used Power Automate, scripts and integrations to reduce manual work."],
  ["Internal applications", "Built low-code apps and connected corporate systems."],
  ["Applied AI", "Used artificial intelligence to streamline workflows and surface insights."],
];
export function profileCopy(locale: Locale) {
  return {
    role: choose(locale, perfil.titulo, "Automation, Development and Data"),
    pitch: choose(locale, "Construo sistemas que automatizam processos, conectam dados e simplificam decisões.", "I build systems that automate processes, connect data and make decisions easier."),
    bio: choose(locale, perfil.bio, [
      "I started in technology and moved into software development. Working inside businesses taught me to connect real problems, data and processes to create tools people can use.",
      "I look for problems worth solving in everyday work: manual processes, fragmented data, repeated work and decisions that need more clarity.",
    ]),
    history: perfil.timeline.map((item, index) => ({
      year: item.ano,
      title: choose(locale, item.titulo, timeline[index][0]),
      detail: choose(locale, item.descricao, timeline[index][1]),
    })),
  };
}
