import type { Projeto } from "../tipos";

// PENDENTE: [desvios-orcamento-relatorio-gestor.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [desvios-orcamento-relatorio-gestor.narrativa] Informar: solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "desvios-orcamento-relatorio-gestor",
  nome: "Desvios de orçamento com relatório automático por gestor",
  participacao: "Estruturei o fluxo para calcular a diferença entre orçamento e realizado antes de separar os registros por gestor. Cada envio reúne apenas o recorte que o destinatário precisa analisar.",
  problema: "O gestor precisa encontrar os desvios da sua área dentro de um orçamento compartilhado por várias equipes.",
  status: "publicado",
  automacao: true,
  contexto: "corporativo",
  categorias: ["power-automate"],
  ordem: 1,
  resumo:
    "Identifica desvios orçamentários e envia automaticamente o relatório individual de cada gestor.",
  tecnologias: ["Power Automate"],
  pipeline: [
    {
      label: "Orçado x realizado",
      icone: "circle",
    },
    {
      label: "Cálculo dos desvios",
      icone: "circle",
    },
    {
      label: "Segmentação por gestor",
      icone: "circle",
    },
    {
      label: "Geração do relatório",
      icone: "circle",
    },
    {
      label: "Envio automático",
      icone: "circle",
    },
  ],
  relacionados: ["bi-executivo-orcamento-desvios"],
};

export default projeto;
