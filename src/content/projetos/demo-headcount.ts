import type { Projeto } from "../tipos";

// PENDENTE: [demo-headcount.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-headcount",
  nome: "Headcount",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 21,
  resumo: "Acompanhamento do quadro de pessoal e de sua evolução no tempo.",
  problema: "Mudanças no quadro precisam ser entendidas em conjunto com a distribuição de pessoas.",
  participacao: "Modelei a leitura do quadro ao longo do tempo, com recortes agregados de composição.",
  solucao: "O estudo permite comparar períodos e observar a distribuição do quadro em nível agregado.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Organização da base", icone: "circle" },
    { label: "Consolidação por período", icone: "circle" },
    { label: "Análise do quadro", icone: "circle" },
  ],
  relacionados: ["demo-turnover", "demo-aderencia-cargo"],
};

export default projeto;
