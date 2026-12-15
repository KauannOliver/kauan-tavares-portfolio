import type { Projeto } from "../tipos";

// PENDENTE: [controle-viagem-celulose.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [controle-viagem-celulose.narrativa] Informar: solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "controle-viagem-celulose",
  nome: "App de controle da Viagem Automatizada — operação de celulose",
  participacao: "Criei no Power Apps a visão de controle da operação de celulose. Organizei a consulta em torno da viagem para que a equipe possa acompanhar a automação e as emissões associadas.",
  problema: "A operação de celulose precisa acompanhar cada viagem desde o registro até a emissão dos documentos de transporte.",
  pipeline: [
    { label: "Selecionar viagem", icone: "circle" },
    { label: "Consultar andamento", icone: "circle" },
    { label: "Conferir emissões", icone: "circle" },
  ],
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-apps"],
  ordem: 5,
  resumo: "Acompanhamento de viagens e documentos de transporte da operação de celulose em Power Apps.",
  tecnologias: ["Power Apps"],
  relacionados: ["viagem-automatizada"],
};

export default projeto;
