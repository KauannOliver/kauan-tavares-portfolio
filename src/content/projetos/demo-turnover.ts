import type { Projeto } from "../tipos";

// PENDENTE: [demo-turnover.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-turnover",
  nome: "Turnover",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 23,
  resumo: "Análise de desligamentos e evolução da rotatividade em nível agregado.",
  problema: "Eventos pontuais precisam de contexto para que tendências de rotatividade possam ser interpretadas.",
  participacao: "Organizei a análise histórica de desligamentos em conjunto com a evolução do quadro.",
  solucao: "O estudo facilita a comparação entre períodos e a exploração de tendências de rotatividade.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Organização dos registros", icone: "circle" },
    { label: "Agregação por período", icone: "circle" },
    { label: "Análise de tendências", icone: "circle" },
  ],
  relacionados: ["demo-headcount", "demo-aderencia-cargo"],
};

export default projeto;
