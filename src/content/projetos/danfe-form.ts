import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "danfe-form",
  nome: "DANFE Form",
  status: "publicado",
  contexto: "pessoal",
  categorias: ["web"],
  ordem: 44,
  resumo: "Protótipo de formulário para preencher e imprimir uma representação visual do DANFE.",
  problema: "O mesmo documento reúne dados de pessoas, produtos e transporte em espaços de impressão limitados.",
  participacao: "Organizei os campos por bloco e conectei a consulta de CEP ao preenchimento do endereço.",
  solucao: "O usuário revisa emitente, destinatário, itens e transporte antes de imprimir. O exercício é visual e não tem validade fiscal.",
  comoFoiFeito: "HTML e Bootstrap estruturam a entrada. JavaScript trata a consulta de endereço e o CSS ajusta a apresentação para impressão.",
  tecnologias: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  pipeline: [
    { label: "Participantes", icone: "circle" },
    { label: "Consultar CEP", icone: "circle" },
    { label: "Produtos e transporte", icone: "circle" },
    { label: "Impressão", icone: "circle" },
  ],
  relacionados: ["importador-notas-fiscais", "central-emissao-documentos"],
  links: {
    github: "https://github.com/KauannOliver/danfe-form-demo",
  },
};

export default projeto;
