import type { Projeto } from "../tipos";

// PENDENTE: [demo-turnover.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-turnover.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-turnover",
  nome: "Turnover",
  participacao: "Organizei a leitura de rotatividade em torno dos desligamentos. A análise ganha contexto quando o leitor considera também o tamanho do quadro de pessoas.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["demo-headcount", "demo-aderencia-cargo"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 23,
  resumo: "Examine desligamentos e rotatividade em um cenário fictício de gestão de pessoas.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiMzIzM2ExNWYtOTVhZS00MTEzLWEwMTYtZWVhMTE0YWI0ZTU5IiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
