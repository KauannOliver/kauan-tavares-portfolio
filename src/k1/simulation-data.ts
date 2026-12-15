import type { Locale } from "./locale";

export const travelSlugs: readonly string[] = ["viagem-automatizada", "gestao-projetos-ia", "sonora-inteligencia-vocal"];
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
