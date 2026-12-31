import type { Projeto } from "../tipos";

// PENDENTE: [demo-banco-horas.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-banco-horas",
  nome: "Banco de horas",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 17,
  resumo: "Acompanhamento de saldos e movimentações de horas em uma visão consolidada.",
  problema: "Saldos vistos isoladamente dificultam entender como as horas variaram ao longo do tempo.",
  participacao: "Estruturei a leitura de saldos e movimentos por período.",
  solucao: "O estudo apresenta a evolução dos saldos e permite alternar entre visão geral e recortes analíticos.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Organização dos registros", icone: "circle" },
    { label: "Consolidação por período", icone: "circle" },
    { label: "Análise dos saldos", icone: "circle" },
  ],
  relacionados: ["demo-headcount", "demo-turnover"],
};

export default projeto;
