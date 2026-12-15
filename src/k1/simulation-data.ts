import type { Locale } from "./locale";

export const features = {
  "viagem-automatizada": { "pt-BR": "Operações e logística", en: "Logistics and operations" },
  "gestao-projetos-ia": { "pt-BR": "Planejamento e IA", en: "Planning and AI" },
  "sonora-inteligencia-vocal": { "pt-BR": "Áudio e IA", en: "Audio and AI" },
  "central-emissao-documentos": { "pt-BR": "Logística e Documentação", en: "Logistics and Documentation" },
};

export function specialty(slug: string, locale: Locale) {
  return Object.hasOwn(features, slug) ? features[slug as keyof typeof features][locale] : undefined;
}

const effort = { portal: 8, data: 7, audit: 5 } as const;

export function schedule(capacity: number, priority: "portal" | "data") {
  const order = [priority, priority === "portal" ? "data" : "portal", "audit"] as const;
  let start = 0;
  return order.map(id => {
    const duration = Math.ceil(effort[id] / capacity);
    const row = { id, start, duration };
    start += duration;
    return row;
  });
}

export const transcript: Record<Locale, string[]> = {
  "pt-BR": [
    "Hoje vamos revisar o fluxo de entregas.",
    "Primeiro, valide os dados recebidos pela operação.",
    "Em seguida, registre o resultado e sinalize a próxima etapa.",
  ],
  en: [
    "Today we will review the delivery workflow.",
    "First, validate the information received by the operations team.",
    "Then, record the result and flag the next step.",
  ],
};
