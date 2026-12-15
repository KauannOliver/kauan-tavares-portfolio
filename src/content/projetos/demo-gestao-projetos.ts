import type { Projeto } from "../tipos";

// PENDENTE: [demo-gestao-projetos.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-gestao-projetos.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-gestao-projetos",
  nome: "Gestão de projetos",
  participacao: "Estruturei uma visão de projetos para exercitar a leitura do portfólio. O visitante pode usar o exemplo para decidir quais iniciativas merecem uma revisão mais detalhada.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["gestao-projetos-ia", "gestao-pessoal-projetos-tarefas"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 20,
  resumo: "Explore uma carteira simulada e identifique quais projetos precisam de acompanhamento.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiZTIzMDExMWUtMWM2Yy00OTQ0LTg2MmItMDQ4MDg5MDE0ZGM4IiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
