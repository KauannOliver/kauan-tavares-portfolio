import { clips } from "../src/k1/audio-data";
import { existsSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import {
  todosProjetos,
  getDestaques,
  publicados,
  metricasCatalogo,
  tecnologiaContagens,
  estudosPowerBi,
} from "../src/lib/catalogo";
import {
  filtrarProjetos,
  filtrosIniciais,
  queryFiltros,
} from "../src/lib/filtros";
import {
  extrairPendencias,
  renderPendencias,
  validarProjetos,
} from "../src/lib/validacao";
import type { Projeto } from "../src/content/tipos";
import { validateEnglish } from "../src/k1/content";
import { schedule, specialty, transcript } from "../src/k1/simulation-data";

test("R2 tradução cobre os projetos publicados e os campos existentes", () => {
  assert.deepEqual(validateEnglish(), []);
});

test("R4 cronograma usa a prioridade e a capacidade selecionadas", () => {
  assert.deepEqual(schedule(2, "data"), [
    { id: "data", start: 0, duration: 4 },
    { id: "portal", start: 4, duration: 4 },
    { id: "audit", start: 8, duration: 3 },
  ]);
  assert.deepEqual(schedule(6, "portal"), [
    { id: "portal", start: 0, duration: 2 },
    { id: "data", start: 2, duration: 2 },
    { id: "audit", start: 4, duration: 1 },
  ]);
});

test("catálogo tem 47 publicações e dez estudos de Power BI, oito com relatório reservado", () => {
  assert.deepEqual(metricasCatalogo(), {
    projetos: 47,
    estudosPowerBi: 10,
    automacoes: 13,
    tecnologias: 73,
  });
  assert.equal(validarProjetos(todosProjetos).erros.length, 0);
  assert.equal(estudosPowerBi.length, 8);
  assert.equal(
    todosProjetos.filter((p) => p.destaque)[0].slug,
    "viagem-automatizada",
  );
  assert.equal(
    todosProjetos
      .filter((p) => p.relatorioReservado)
      .every((p) => p.contexto === "corporativo"),
    true,
  );
});
test("rascunhos não entram nas contagens nem na lista pública", () => {
  const draft: Projeto = {
    ...todosProjetos[0],
    slug: "rascunho",
    status: "rascunho",
    tecnologias: ["Python"],
  };
  assert.equal(publicados([draft]).length, 0);
  assert.deepEqual(
    metricasCatalogo([...todosProjetos, draft]),
    metricasCatalogo(),
  );
  assert.equal(tecnologiaContagens([draft]).length, 0);
});

test("a Stack conta projetos distintos mesmo se uma tecnologia se repetir com outra capitalização", () => {
  const projeto = { ...todosProjetos[0], tecnologias: ["SQL", "sql", "SQL"] };
  assert.equal(tecnologiaContagens([projeto])[0].count, 1);
  assert.equal(metricasCatalogo([projeto]).tecnologias, 1);
});
test("filtros combinam categoria secundária, contexto, tecnologia e busca sem acentos", () => {
  assert.equal(
    filtrarProjetos(todosProjetos, {
      ...filtrosIniciais,
      categoria: "bots-ia",
      contexto: "corporativo",
      tecnologia: "Power Apps",
      busca: "curriculos",
    })[0].slug,
    "recrutamento-inteligente",
  );
  assert.equal(
    filtrarProjetos(todosProjetos, {
      ...filtrosIniciais,
      categoria: "power-bi",
    }).length,
    10,
  );
  assert.equal(
    filtrarProjetos(todosProjetos, {
      ...filtrosIniciais,
      busca: "termo inexistente",
    }).length,
    0,
  );
});
test("consulta ilustrativa reflete todos os filtros e escapa apóstrofos", () => {
  assert.equal(queryFiltros(filtrosIniciais), "SELECT * FROM projetos;");
  const query = queryFiltros({
    categoria: "web",
    contexto: "pessoal",
    tecnologia: "APIs REST",
    busca: "d'água",
  });
  assert.ok(query.includes("busca = 'd''água'"));
  assert.ok(query.includes("categoria = 'web' AND contexto = 'pessoal'"));
});
test("tecnologia desconhecida avisa, conta e recebe ícone padrão", () => {
  const projeto = {
    ...todosProjetos[0],
    tecnologias: ["Ferramenta confirmada"],
  };
  const result = validarProjetos([projeto, ...todosProjetos.slice(1)]);
  assert.equal(result.erros.length, 0);
  assert.equal(result.avisos.length, 1);
  assert.equal(tecnologiaContagens([projeto])[0].icone, "code");
});
test("validação bloqueia slugs duplicados, categoria inválida, relação quebrada e resumo ausente", () => {
  assert.ok(
    validarProjetos([...todosProjetos, todosProjetos[0]]).erros.some((e) =>
      e.includes("duplicado"),
    ),
  );
  const broken = {
    ...todosProjetos[0],
    categorias: ["inexistente"],
    relacionados: ["nao-existe"],
    resumo: " ",
  } as unknown as Projeto;
  const result = validarProjetos([broken]);
  assert.ok(result.erros.some((e) => e.includes("categoria")));
  assert.ok(result.erros.some((e) => e.includes("relacionado")));
  assert.ok(result.erros.some((e) => e.includes("resumo")));
});
test("blocos narrativos podem estar ausentes e tecnologias pode ser lista vazia", () => {
  const projeto: Projeto = {
    slug: "minimal",
    nome: "Projeto",
    resumo: "Descrição fornecida.",
    categorias: ["web"],
    contexto: "pessoal",
    status: "publicado",
    tecnologias: [],
  };
  assert.deepEqual(validarProjetos([projeto]), { erros: [], avisos: [] });
});
test("estudos de Power BI reservados rejeitam links de relatório e imagens", () => {
  const study = todosProjetos.find((project) => project.relatorioReservado)!;
  for (const extra of [{ links: { demo: "https://app.powerbi.com/" } }, { imagens: ["/captura.png"] }]) {
    const { erros } = validarProjetos([{ ...study, ...extra }, ...todosProjetos.filter(p => p !== study)]);
    assert.ok(erros.some(error => error.startsWith(study.slug)));
  }
});
test("pendências têm IDs estáveis e documento determinístico sincronizável", () => {
  const itens = extrairPendencias(
    "src/content/projetos/teste.ts",
    "// PENDENTE: [teste.ano] Confirmar o ano.\n// comentário comum\n// PENDENTE: [teste.stack] Confirmar tecnologias.",
  );
  assert.equal(itens.length, 2);
  const doc = renderPendencias(itens);
  assert.ok(doc.includes("**teste.ano**"));
  assert.equal(doc, renderPendencias(itens));
});

test("destaques ordenados pelo conteúdo excluem rascunhos", () => {
  assert.deepEqual(
    getDestaques().map((p) => p.slug),
    ["viagem-automatizada", "sonora-inteligencia-vocal", "gestao-projetos-ia", "central-emissao-documentos"],
  );
  assert.deepEqual(
    getDestaques([
      {
        ...todosProjetos[0],
        destaque: true,
        status: "rascunho",
        ordemDestaque: 0,
      },
    ]),
    [],
  );
  assert.equal(getDestaques()[1].contexto, "pessoal");
});

test("automações dependem do sinalizador, não da categoria, e ignoram rascunhos", () => {
  const base = todosProjetos[0];
  const lista: Projeto[] = [
    { ...base, categorias: ["python"], automacao: true },
    { ...base, categorias: ["power-automate"], automacao: false },
    { ...base, categorias: ["python"], automacao: true, status: "rascunho" },
  ];
  assert.equal(metricasCatalogo(lista).automacoes, 1);
  for (const campo of [
    { automacao: "sim" },
    { ordemDestaque: -1 },
    { ordemDestaque: 0.5 },
  ]) {
    assert.ok(
      validarProjetos([
        { ...base, ...campo } as unknown as Projeto,
        ...todosProjetos.slice(1),
      ]).erros.length > 0,
    );
  }
});

test("Python, contexto e tecnologia combinam; o portal não adiciona dashboards internos", () => {
  const filtro = { ...filtrosIniciais, categoria: "python" as const };
  assert.equal(filtrarProjetos(todosProjetos, filtro).length, 13);
  assert.equal(
    filtrarProjetos(todosProjetos, { ...filtro, contexto: "pessoal" }).length,
    4,
  );
  assert.deepEqual(
    filtrarProjetos(todosProjetos, { ...filtro, tecnologia: "OpenCV" }).map(
      (p) => p.slug,
    ),
    ["visao-computacional-motorista"],
  );
  assert.equal(
    todosProjetos.find((p) => p.slug === "portal-indicadores")?.relatorioReservado,
    undefined,
  );
  assert.equal(validarProjetos(todosProjetos).avisos.length, 0);
});

test("slugs anteriores preservados, exclusões e conteúdo público sem caminhos ou segredos", () => {
  const antigos = [
    "viagem-automatizada",
    "desvios-orcamento-relatorio-gestor",
    "automacao-emissoes-qrcode-veiculos",
    "bi-executivo-orcamento-desvios",
    "app-integrado-teamculture",
    "controle-viagem-celulose",
    "controle-viagem-mineracao",
    "recrutamento-inteligente",
    "gestao-pessoal-projetos-tarefas",
    "painel-manutencao-frota",
    "gestao-projetos-ia",
    "plataforma-investimentos",
    "treino-ia",
    "bolao-copa-2026",
    "bot-ofertas-telegram",
    "bot-alertas-manutencao",
    "demo-aderencia-cargo",
    "demo-banco-horas",
    "demo-frota-terceiro-rodoviario",
    "demo-gestao-nfe",
    "demo-gestao-projetos",
    "demo-headcount",
    "demo-modelo-gestao",
    "demo-turnover",
  ];
  const slugs = new Set(todosProjetos.map((p) => p.slug));
  for (const slug of antigos) assert.ok(slugs.has(slug), slug);
  assert.equal(slugs.size, 47);
  assert.equal(todosProjetos.filter((p) => !p.relatorioReservado).length, 39);
  const conteudo = JSON.stringify(todosProjetos);
  assert.doesNotMatch(conteudo, /openclaude|torre de controle|torre-controle/i);
  assert.doesNotMatch(
    conteudo,
    /[A-Z]:\\|(?:10|192\.168)\.\d+\.\d+|sk-proj-|password=|api_key=/i,
  );
  for (const p of todosProjetos) {
    assert.equal(p.ano, undefined);
    assert.equal(p.emProducao, undefined);
  }
});

test("R2/AB-01 somente repositórios aprovados e quatro aplicativos", () => {
  const allowed = {
    "sonora-inteligencia-vocal": "sonora",
    "plataforma-investimentos": "investk",
    "treino-ia": "my-workout",
    "bot-ofertas-telegram": "offer-scout",
    "bolao-copa-2026": "world-cup-prediction-league",
    "central-solicitacoes": "request-management-portal",
    "consulta-fipe-caminhoes": "fipe-truck-explorer",
    "coleta-pracas-pedagio": "brazil-toll-plaza-scraper",
    "gestao-pizzaria": "pizzeria-order-manager",
    "visao-computacional-motorista": "closed-eye-monitor",
    "k1-cinema": "omdb-movie-list",
    "gerador-rotas-mapas": "generator-route",
    "portal-relatorios-gerenciais": "fpa-reports",
    "danfe-form": "danfe-form-demo",
    "portal-estudante": "student-portal-prototype",
    "geolocalizacao-navegador": "backscan-test"
  };
  const linked = todosProjetos.filter(p => p.links?.github);
  assert.deepEqual(Object.fromEntries(linked.map(p => [p.slug, p.links!.github!.replace("https://github.com/KauannOliver/", "")])), allowed);
  assert.deepEqual(todosProjetos.flatMap(p => p.links?.demo ?? []).sort(), [
    "https://invest-k.vercel.app/", "https://k1-my-workout.vercel.app/", "https://k1-omdb-movie.vercel.app/", "https://k1-sonora.vercel.app/",
  ]);
});

test("R3/AB-04 especialidade acompanha o projeto mesmo em ordem inversa", () => {
  assert.deepEqual(getDestaques().reverse().map(p => specialty(p.slug, "pt-BR")), [
    "Logística e Documentação", "Planejamento e IA", "Áudio e IA", "Operações e logística",
  ]);
  assert.equal(specialty("sonora-inteligencia-vocal", "en"), "Audio and AI");
  assert.equal(specialty("gestao-projetos-ia", "en"), "Planning and AI");
  assert.equal(specialty("outro", "en"), undefined);
});

test("R4 seis falas com duração e picos de amplitude", () => {
  assert.equal(Object.keys(clips).length, 6);
  for (const [lang, lines] of Object.entries(transcript)) {
    lines.forEach((_, i) => {
      const key = lang.toLowerCase() + "-" + i;
      assert.ok(existsSync("public/audio/" + key + ".mp3"));
      assert.ok(clips[key].duration > 0);
      assert.equal(clips[key].peaks.length, 64);
      assert.equal(Math.max(...clips[key].peaks), 100);
    });
  }
});
