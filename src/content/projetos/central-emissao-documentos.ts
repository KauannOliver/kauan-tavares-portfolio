import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "central-emissao-documentos",
  nome: "Central de Emissão de Documentos",
  status: "publicado",
  contexto: "corporativo",
  categorias: ["web"],
  ordem: 39,
  destaque: true,
  ordemDestaque: 3,
  resumo: "Do celular do motorista à fila da central, cada pedido de documento pode ser acompanhado até a confirmação no ERP.",
  problema: "O motorista precisa saber em que ponto está o pedido. Na central, duas pessoas podem tentar atender a mesma solicitação ao mesmo tempo.",
  participacao: "Desenvolvi o módulo de emissão no aplicativo e no portal da central. Minha contribuição cobre a solicitação, a conferência e o acompanhamento. A equipe da central realiza a emissão fiscal no ERP.",
  solucao: "O motorista consulta viagens anteriores, envia uma imagem com várias notas e acompanha o pedido. A central confere os dados reconhecidos por OCR e registra o andamento para consulta no celular.",
  comoFoiFeito: "O processamento em fila separa a leitura da imagem da interação no celular. Antes de avançar, o módulo verifica o estado do pedido para evitar mudanças concorrentes. O histórico liga as transições à viagem e a integração consulta o ERP.",
  tecnologias: ["Next.js", "TypeScript", "PostgreSQL", "OCR", "TOTVS Protheus"],
  pipeline: [
    { label: "Escolher viagem", icone: "circle" },
    { label: "Enviar imagem", icone: "circle" },
    { label: "Ler notas com OCR", icone: "circle" },
    { label: "Conferir na central", icone: "circle" },
    { label: "Emitir no ERP", icone: "circle" },
    { label: "Confirmar no app", icone: "circle" },
  ],
  relacionados: ["viagem-automatizada", "controle-viagem-mineracao"],
};

export default projeto;
