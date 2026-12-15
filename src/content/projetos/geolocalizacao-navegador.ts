import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "geolocalizacao-navegador",
  nome: "Geolocalização no navegador",
  status: "publicado",
  contexto: "pessoal",
  categorias: ["web"],
  ordem: 46,
  resumo: "Demonstração da localização com consentimento explícito e coordenadas exibidas apenas no navegador.",
  problema: "Abrir uma página não significa que o visitante queira informar a localização.",
  participacao: "Implementei uma confirmação antes da solicitação de permissão do navegador e uma ação para limpar o resultado.",
  solucao: "O visitante decide quando iniciar a consulta. A interface explica recusas de permissão e indisponibilidade de localização.",
  comoFoiFeito: "A Geolocation API só é chamada após a confirmação e o clique. O aplicativo exibe as coordenadas sem gravá-las ou enviá-las a um servidor.",
  tecnologias: ["HTML", "CSS", "JavaScript", "Geolocation API"],
  pipeline: [
    { label: "Consentir", icone: "circle" },
    { label: "Solicitar permissão", icone: "circle" },
    { label: "Ver coordenadas", icone: "circle" },
    { label: "Limpar", icone: "circle" },
  ],
  relacionados: ["gerador-rotas-mapas", "k1-cinema"],
  links: {
    github: "https://github.com/KauannOliver/backscan-test",
  },
};

export default projeto;
