import type { Projeto } from "../tipos";

// PENDENTE: [demo-banco-horas.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-banco-horas.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-banco-horas",
  nome: "Banco de horas",
  participacao: "Organizei uma leitura de saldos de horas com dados fictícios. O exercício é identificar onde há acúmulo de horas e onde o saldo precisa ser recomposto.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["demo-headcount", "demo-turnover"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 17,
  resumo: "Explore saldos de horas em uma equipe fictícia e identifique situações que pedem revisão.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiZWY4ZDYxYjctNzgzNS00NDA0LWI1MzYtOWRkYzI3OGQxZmFmIiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
