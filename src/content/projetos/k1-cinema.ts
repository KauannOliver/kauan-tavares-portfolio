import type { Projeto } from "../tipos";

const projeto: Projeto = {
  slug: "k1-cinema",
  nome: "K1 Cinema",
  status: "publicado",
  contexto: "pessoal",
  categorias: ["web"],
  ordem: 41,
  resumo: "Busca de filmes e séries com detalhes da OMDb e uma coleção pessoal salva no navegador.",
  problema: "Depois de encontrar um título, é fácil esquecer se ele já foi visto ou apenas salvo para depois.",
  participacao: "Integrei a pesquisa à OMDb e separei os estados de favorito e assistido para que um título possa ter as duas marcações.",
  solucao: "A pessoa consulta a ficha do título, monta a coleção e exporta a lista em JSON para guardar uma cópia.",
  comoFoiFeito: "Uma função na Vercel intermedeia as consultas e mantém a chave da OMDb no servidor. As escolhas ficam no navegador.",
  tecnologias: ["JavaScript", "OMDb", "APIs REST"],
  pipeline: [
    { label: "Buscar título", icone: "circle" },
    { label: "Consultar OMDb", icone: "circle" },
    { label: "Abrir ficha", icone: "circle" },
    { label: "Marcar na coleção", icone: "circle" },
    { label: "Exportar JSON", icone: "circle" },
  ],
  relacionados: ["consulta-fipe-caminhoes", "plataforma-investimentos"],
  links: {
    github: "https://github.com/KauannOliver/omdb-movie-list",
    demo: "https://k1-omdb-movie.vercel.app/",
  },
};

export default projeto;
