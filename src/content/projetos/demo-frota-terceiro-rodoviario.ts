import type { Projeto } from "../tipos";

// PENDENTE: [demo-frota-terceiro-rodoviario.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-frota-terceiro-rodoviario.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-frota-terceiro-rodoviario",
  nome: "Frota própria e terceiros",
  participacao: "Organizei a comparação entre frota própria e transporte contratado. A leitura parte da participação de cada modalidade na operação rodoviária simulada.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["painel-manutencao-frota", "viagem-automatizada"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 18,
  resumo:
    "Compare o uso da frota própria e de transportadoras contratadas no transporte rodoviário.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiYTE4ZTBjYzEtZGMzZi00NTEwLTg5OWQtOWQyMDY0MWI3NjA4IiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
