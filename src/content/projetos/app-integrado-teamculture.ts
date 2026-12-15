import type { Projeto } from "../tipos";

// PENDENTE: [app-integrado-teamculture.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [app-integrado-teamculture.narrativa] Informar: solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "app-integrado-teamculture",
  nome: "App integrado ao TeamCulture via API",
  participacao: "Conectei as ações do Power Apps à API do TeamCulture e usei a resposta para atualizar a tela. Assim o usuário acompanha o retorno da plataforma na mesma interface em que fez a consulta.",
  problema: "A equipe precisava consultar informações do TeamCulture durante o uso do aplicativo interno.",
  relacionados: ["controle-viagem-celulose", "controle-viagem-mineracao"],
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-apps"],
  ordem: 4,
  resumo: "Integração do Power Apps ao TeamCulture para consultar dados por API e atualizar a tela com o retorno.",
  tecnologias: ["Power Apps", "APIs REST", "TeamCulture"],
  pipeline: [
    {
      label: "Ação no app",
      icone: "circle",
    },
    {
      label: "Requisição à API",
      icone: "circle",
    },
    {
      label: "Plataforma TeamCulture",
      icone: "circle",
    },
    {
      label: "Retorno dos dados",
      icone: "circle",
    },
    {
      label: "Atualização no app",
      icone: "circle",
    },
  ],
};

export default projeto;
