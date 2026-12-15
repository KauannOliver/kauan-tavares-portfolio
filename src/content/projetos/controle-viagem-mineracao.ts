import type { Projeto } from "../tipos";

// PENDENTE: [controle-viagem-mineracao.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [controle-viagem-mineracao.narrativa] Informar: solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "controle-viagem-mineracao",
  nome: "App de controle da Viagem Automatizada — operação de mineração",
  participacao: "Adaptei o acompanhamento da Viagem Automatizada ao transporte de minério. O aplicativo reúne a situação da viagem e o controle das emissões para a equipe da operação.",
  problema: "A equipe de mineração precisa localizar uma viagem e conferir a situação dos documentos no mesmo fluxo de trabalho.",
  pipeline: [
    { label: "Selecionar viagem", icone: "circle" },
    { label: "Consultar andamento", icone: "circle" },
    { label: "Conferir emissões", icone: "circle" },
  ],
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-apps"],
  ordem: 6,
  resumo: "Controle das emissões vinculadas às viagens de transporte de minério no Power Apps.",
  tecnologias: ["Power Apps"],
  relacionados: ["viagem-automatizada"],
};

export default projeto;
