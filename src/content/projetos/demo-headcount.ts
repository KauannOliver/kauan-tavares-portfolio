import type { Projeto } from "../tipos";

// PENDENTE: [demo-headcount.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-headcount.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-headcount",
  nome: "Headcount",
  participacao: "Montei uma visão de quadro de pessoal com dados simulados. O objetivo é interpretar o tamanho do quadro sem confundir quantidade de pessoas com movimentações de entrada e saída.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["demo-turnover", "demo-aderencia-cargo"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 21,
  resumo: "Analise o tamanho do quadro de pessoal em um cenário de gestão de pessoas.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiYjc3ZjkwYzUtNzBkNi00ZTEzLWI1NzktNTM1YWE1MTA2NTRlIiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
