import type { Projeto } from "../tipos";

// PENDENTE: [demo-gestao-nfe.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-gestao-nfe.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-gestao-nfe",
  nome: "Gestão de NF-e",
  participacao: "Preparei uma visão de notas fiscais eletrônicas com dados fictícios para explorar como um conjunto de documentos pode ser analisado em uma única consulta.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["importador-notas-fiscais", "consulta-automatizada-faturas"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 19,
  resumo: "Consulte uma base fictícia de notas fiscais eletrônicas em um painel de acompanhamento.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiYmI5MDU1MTktZDIxNy00YjdkLWEzMGMtOTk4Y2U1Y2YyNDg3IiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
