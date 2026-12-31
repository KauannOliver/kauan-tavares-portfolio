import type { Projeto } from "../tipos";

// PENDENTE: [demo-aderencia-cargo.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-aderencia-cargo",
  nome: "Aderência ao cargo",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 16,
  resumo: "Uma leitura de aderência ao cargo para apoiar conversas de desenvolvimento.",
  problema: "Comparar expectativas do cargo e informações de avaliação de forma consistente.",
  participacao: "Organizei a informação em uma visão voltada à leitura das diferenças entre perfil e função.",
  solucao: "O estudo reúne dimensões de avaliação e permite comparar resultados por recortes gerais.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Organização das dimensões", icone: "circle" },
    { label: "Preparação dos dados", icone: "circle" },
    { label: "Comparação de perfis", icone: "circle" },
  ],
  relacionados: ["demo-headcount", "demo-turnover"],
};

export default projeto;
