import type { Projeto } from "../tipos";

// PENDENTE: [demo-frota-terceiro-rodoviario.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-frota-terceiro-rodoviario",
  nome: "Frota própria e terceiros",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 18,
  resumo: "Análise comparativa de frota própria e transporte contratado.",
  problema: "Comparar modalidades de transporte exige uma base de análise consistente.",
  participacao: "Organizei a comparação para que as duas modalidades pudessem ser lidas lado a lado.",
  solucao: "O estudo consolida registros de transporte e permite comparar a participação das modalidades ao longo do tempo.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Preparação da base", icone: "circle" },
    { label: "Agrupamento por modalidade", icone: "circle" },
    { label: "Comparação", icone: "circle" },
  ],
  relacionados: ["painel-manutencao-frota", "viagem-automatizada"],
};

export default projeto;
