import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "gerador-rotas-mapas",
  nome: "Gerador de Rotas e Mapas",
  status: "publicado",
  contexto: "pessoal",
  categorias: ["python"],
  ordem: 42,
  resumo: "Transforma uma linha do Excel em um mapa navegável com trajeto, distância e tempo estimado.",
  problema: "Os endereços na planilha não mostram o caminho entre os pontos nem a extensão do percurso.",
  participacao: "Montei um fluxo de mesa que parte da seleção da rota e termina em um arquivo HTML que pode ser aberto no navegador.",
  solucao: "O operador seleciona a origem e o destino de um registro, visualiza o percurso e salva o mapa para consulta.",
  comoFoiFeito: "O pandas lê a planilha e o Geopy resolve os endereços em coordenadas. O OpenRouteService calcula o trajeto e o Folium desenha a geometria no mapa.",
  tecnologias: ["Python", "Flet", "pandas", "Geopy", "OpenRouteService", "Folium"],
  pipeline: [
    { label: "Linha do Excel", icone: "circle" },
    { label: "Geocodificação", icone: "circle" },
    { label: "Cálculo da rota", icone: "circle" },
    { label: "Mapa em HTML", icone: "circle" },
  ],
  relacionados: ["coleta-pracas-pedagio", "geolocalizacao-navegador"],
  links: {
    github: "https://github.com/KauannOliver/generator-route",
  },
};

export default projeto;
