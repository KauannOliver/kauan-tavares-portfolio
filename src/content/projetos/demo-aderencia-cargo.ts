import type { Projeto } from "../tipos";

// PENDENTE: [demo-aderencia-cargo.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [demo-aderencia-cargo.narrativa] Informar: problema, solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "demo-aderencia-cargo",
  nome: "Aderência ao cargo",
  participacao: "Preparei uma análise de aderência com dados fictícios. A pergunta que orienta a leitura é onde o perfil observado se distancia do esperado para o cargo.",
  pipeline: [
    { label: "Abrir painel", icone: "circle" },
    { label: "Explorar dados fictícios", icone: "circle" },
    { label: "Interpretar indicadores", icone: "circle" },
  ],
  relacionados: ["demo-headcount", "demo-turnover"],
  status: "publicado",
  contexto: "pessoal",
  categorias: ["power-bi"],
  ordem: 16,
  resumo: "Compare o perfil observado com as expectativas do cargo em um cenário de avaliação fictício.",
  tecnologias: ["Power BI"],
  powerBiUrl:
    "https://app.powerbi.com/view?r=eyJrIjoiZmIxYzY4NzItYzk5Zi00Njg2LTg2OGQtZDlkOTlkMDAxYjdlIiwidCI6IjI0NTkxYjYxLWRlMmUtNDljNC04ZDRhLWNkYWQyODU3MTMzOCJ9",
};

export default projeto;
