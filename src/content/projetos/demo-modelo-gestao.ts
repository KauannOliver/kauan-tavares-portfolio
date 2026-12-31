import type { Projeto } from "../tipos";

// PENDENTE: [demo-modelo-gestao.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-modelo-gestao",
  nome: "Modelo de gestão",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 22,
  resumo: "Visão gerencial para leitura consolidada de desempenho.",
  problema: "Análises fragmentadas dificultam a comparação de resultados em reuniões de acompanhamento.",
  participacao: "Reuni as informações de gestão em uma estrutura voltada à leitura executiva.",
  solucao: "O estudo combina visão geral, comparação entre períodos e navegação por temas de desempenho.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Preparação das informações", icone: "circle" },
    { label: "Consolidação gerencial", icone: "circle" },
    { label: "Análise por tema", icone: "circle" },
  ],
  relacionados: ["bi-executivo-orcamento-desvios", "demo-gestao-projetos"],
};

export default projeto;
