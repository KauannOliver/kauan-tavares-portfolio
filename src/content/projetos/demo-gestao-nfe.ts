import type { Projeto } from "../tipos";

// PENDENTE: [demo-gestao-nfe.metadados] Confirmar ano e estado de produção.
const projeto: Projeto = {
  slug: "demo-gestao-nfe",
  nome: "Gestão de NF-e",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-bi"],
  relatorioReservado: true,
  ordem: 19,
  resumo: "Organização da consulta e do acompanhamento de notas fiscais eletrônicas.",
  problema: "A dispersão de registros dificulta a leitura conjunta de documentos fiscais.",
  participacao: "Preparei uma visão que liga o panorama dos documentos à consulta por recortes.",
  solucao: "O estudo consolida registros de NF-e e facilita a busca por período em uma leitura centralizada.",
  tecnologias: ["Power BI"],
  pipeline: [
    { label: "Consolidação das informações", icone: "circle" },
    { label: "Organização por período", icone: "circle" },
    { label: "Consulta", icone: "circle" },
  ],
  relacionados: ["importador-notas-fiscais", "consulta-automatizada-faturas"],
};

export default projeto;
