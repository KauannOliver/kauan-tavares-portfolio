import type { Projeto } from "../tipos";

// PENDENTE: [demo-modelo-gestao.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-modelo-gestao.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-modelo-gestao",
  nome: "Modelo de gestão",
  participacao: "Reuni indicadores de gestão em uma visão de acompanhamento. A demonstração convida o leitor a escolher qual indicador investigar primeiro em uma reunião de resultados.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["bi-executivo-orcamento-desvios", "demo-gestao-projetos"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 22,
  resumo: "Explore indicadores de desempenho para orientar uma reunião de acompanhamento.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiZGQ1NTA0ZGQtZmY3MS00Y2QwLWIxNjYtMGI3MmZlMTVlYTAxIiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
