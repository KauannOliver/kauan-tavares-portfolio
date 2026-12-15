import type { Projeto } from "../tipos";

// PENDENTE: [viagem-automatizada.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [viagem-automatizada.narrativa] Informar: impacto, aprendizado.
const projeto: Projeto = {
  slug: "viagem-automatizada",
  nome: "Viagem Automatizada",
  participacao: "Integrei as etapas no Power Automate para que o cadastro da viagem no Protheus use dados já conferidos. A sequência liga o conhecimento de transporte (CT-e) ao manifesto eletrônico (MDF-e).",
  problema: "Os dados da viagem chegam de fontes diferentes e precisam estar consistentes antes de iniciar o processo fiscal.",
  status: "publicado",
  automacao: true,
  contexto: "corporativo",
  categorias: ["power-automate"],
  ordem: 0,
  resumo:
    "Busca, valida e integra informações para criar viagens no Protheus e iniciar a emissão de documentos.",
  tecnologias: ["Power Automate", "TOTVS Protheus", "CT-e", "MDF-e"],
  pipeline: [
    {
      label: "Coleta em múltiplas fontes",
      icone: "circle",
    },
    {
      label: "Tratamento e validação",
      icone: "circle",
    },
    {
      label: "Criação da viagem no Protheus",
      icone: "circle",
    },
    {
      label: "Emissão do CT-e",
      icone: "circle",
    },
    {
      label: "Manifesto (MDF-e)",
      icone: "circle",
    },
    {
      label: "Viagem pronta",
      icone: "circle",
    },
  ],
  destaque: true,
  ordemDestaque: 0,
  solucao:
    "Busca informações em diferentes fontes, trata e valida os dados, insere a viagem no ERP TOTVS Protheus e já inicia automaticamente a emissão de CT-e, manifesto (MDF-e) e demais documentos. Implantado em diversas operações e para diferentes clientes, com novos clientes entrando no processo.",
  comoFoiFeito: "Dividi o processo em preparação dos dados, registro no ERP e emissão. A validação vem antes do cadastro para que as etapas seguintes partam da mesma viagem. Os aplicativos de controle permitem acompanhar o andamento em cada operação.",
  subcases: [
    { titulo: "Celulose", descricao: "A equipe acompanha no Power Apps os documentos vinculados à viagem que o fluxo criou." },
    { titulo: "Mineração", descricao: "O mesmo fluxo de integração atende à operação de minério, com uma visão de controle própria para conferir as emissões." },
  ],
  relacionados: ["controle-viagem-celulose", "controle-viagem-mineracao"],
};

export default projeto;
