import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "portal-estudante",
  nome: "Portal do Estudante",
  status: "publicado",
  contexto: "pessoal",
  categorias: ["web"],
  ordem: 45,
  resumo: "Protótipo responsivo para consultar disciplinas, calendário, notas, documentos e finanças.",
  problema: "Uma consulta rápida pelo celular pode exigir passar por várias áreas da vida acadêmica.",
  participacao: "Desenhei a navegação a partir de um painel com caminhos para as tarefas acadêmicas e administrativas.",
  solucao: "O aluno parte da visão geral para conferir uma nota, consultar o calendário ou abrir a área financeira.",
  comoFoiFeito: "Componentes React e estilos responsivos em Tailwind estruturam as telas no Next.js. O estado local permite explorar o protótipo sem integração com uma secretaria real.",
  tecnologias: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  pipeline: [
    { label: "Painel", icone: "circle" },
    { label: "Escolher área", icone: "circle" },
    { label: "Consultar detalhes", icone: "circle" },
    { label: "Voltar ao resumo", icone: "circle" },
  ],
  relacionados: ["assistente-estudos-ia", "portal-relatorios-gerenciais"],
  links: {
    github: "https://github.com/KauannOliver/student-portal-prototype",
  },
};

export default projeto;
