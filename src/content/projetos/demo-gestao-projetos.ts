import type { Projeto } from "../tipos";

// PENDENTE: [demo-gestao-projetos.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-gestao-projetos",
  nome: "Gestão de projetos",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 20,
  resumo: "Visão consolidada de uma carteira de projetos para acompanhar sua evolução.",
  problema: "Informações dispersas tornam difícil compreender o andamento da carteira em conjunto.",
  participacao: "Estruturei uma visão de portfólio com percursos do panorama ao detalhe.",
  solucao: "O estudo reúne informações de acompanhamento e permite consultar iniciativas por período e situação geral.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Organização da carteira", icone: "circle" },
    { label: "Consolidação do andamento", icone: "circle" },
    { label: "Revisão por projeto", icone: "circle" },
  ],
  relacionados: ["gestao-projetos-ia", "gestao-pessoal-projetos-tarefas"],
};

export default projeto;
