import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "gestao-provisoes-estornos",
  nome: "Gestão de Provisões e Estornos",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["python"],
  ordem: 40,
  resumo: "Aplicativo de mesa para consultar saldos por cliente e acompanhar provisões, baixas e estornos.",
  problema: "Um saldo isolado não explica quais lançamentos levaram ao valor atual.",
  participacao: "Organizei o cadastro de clientes e o registro das movimentações para conectar cada lançamento à consulta do saldo.",
  solucao: "A equipe consulta a posição por cliente, registra ajustes e exporta os movimentos para conferência financeira.",
  comoFoiFeito: "A interface em Flet conduz o lançamento. O pandas agrupa as movimentações e o openpyxl prepara as planilhas de conferência em Excel.",
  tecnologias: ["Python", "Flet", "pandas", "openpyxl", "Excel"],
  pipeline: [
    { label: "Cliente", icone: "circle" },
    { label: "Provisão", icone: "circle" },
    { label: "Baixa ou estorno", icone: "circle" },
    { label: "Saldo atualizado", icone: "circle" },
    { label: "Relatório", icone: "circle" },
  ],
  relacionados: ["consolidacao-payroll-provisoes", "bi-executivo-orcamento-desvios"],
};

export default projeto;
