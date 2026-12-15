import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "portal-relatorios-gerenciais",
  nome: "Portal de Relatórios Gerenciais",
  status: "publicado",
  contexto: "pessoal",
  categorias: ["web"],
  ordem: 43,
  resumo: "Protótipo de administração de relatórios incorporados com usuários, perfis e permissões no Supabase.",
  problema: "Quem administra o catálogo precisa decidir quais relatórios cada perfil poderá abrir.",
  participacao: "Modelei as telas de manutenção do catálogo e a relação entre contas, permissões e relatórios visíveis.",
  solucao: "A proposta separa a gestão de acessos da experiência de quem escolhe e consulta um relatório incorporado.",
  comoFoiFeito: "O Next.js organiza as páginas e o Supabase dá suporte às contas e aos dados. Para executar o protótipo ainda é preciso configurar o ambiente e alinhar os tipos dos campos administrativos.",
  tecnologias: ["Next.js", "TypeScript", "Supabase"],
  pipeline: [
    { label: "Cadastrar relatório", icone: "circle" },
    { label: "Definir acesso", icone: "circle" },
    { label: "Filtrar catálogo", icone: "circle" },
    { label: "Abrir relatório", icone: "circle" },
  ],
  relacionados: ["portal-indicadores", "central-solicitacoes"],
  links: {
    github: "https://github.com/KauannOliver/fpa-reports",
  },
};

export default projeto;
