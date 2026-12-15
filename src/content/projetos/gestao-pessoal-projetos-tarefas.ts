import type { Projeto } from "../tipos";

// PENDENTE: [gestao-pessoal-projetos-tarefas.metadados] Confirmar ano, estado de produção, métricas reais e links adicionais.
// PENDENTE: [gestao-pessoal-projetos-tarefas.narrativa] Informar: solucao, comoFoiFeito, impacto, aprendizado.
const projeto: Projeto = {
  slug: "gestao-pessoal-projetos-tarefas",
  nome: "Gestão pessoal de projetos e tarefas",
  participacao: "Montei um registro de atividades no Power Apps para relacionar cada tarefa ao projeto e documentar o que entreguei ao longo do trabalho.",
  problema: "Tarefas diárias perdem contexto quando ficam separadas dos projetos e entregas a que pertencem.",
  pipeline: [
    { label: "Projeto", icone: "circle" },
    { label: "Tarefas", icone: "circle" },
    { label: "Registro de entrega", icone: "circle" },
    { label: "Histórico", icone: "circle" },
  ],
  relacionados: ["app-integrado-teamculture", "controle-viagem-celulose"],
  status: "publicado",
  contexto: "corporativo",
  categorias: ["power-apps"],
  ordem: 8,
  resumo:
    "Registro pessoal de projetos, tarefas e entregas para acompanhar o histórico de trabalho.",
  tecnologias: ["Power Apps"],
};

export default projeto;
