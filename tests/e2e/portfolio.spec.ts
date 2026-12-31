import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("R1/R2 páginas localizadas, marca, tema persistente e navegação por comandos", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Kauan");
  await expect(page.locator(".hero .logo-dark")).toBeVisible();
  await page.getByRole("button", { name: "Tema claro" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".hero .logo-light")).toBeVisible();
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: "Comandos" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Buscar destino" }).fill("projetos");
  await expect(page.getByRole("dialog").getByRole("link", { name: "Projetos", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Comandos" })).toHaveCount(0);
  await page.getByRole("link", { name: "EN English" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
});

test("Power BI aparece no catálogo e não ocupa um item no menu", async ({ page }) => {
  for (const [home, catalog, action] of [
    ["/", "/projetos", "Ver projetos de Power BI"],
    ["/en", "/en/projects", "View Power BI projects"],
  ]) {
    await page.goto(home);
    const menuButton = page.locator(".menu-toggle");
    if (await menuButton.isVisible()) await menuButton.click();
    await expect(page.locator(".main-nav").locator(`a[href="${catalog}"]`)).toBeVisible();
    await expect(page.locator(".main-nav").getByText("Power BI", { exact: true })).toHaveCount(0);
    if (await menuButton.isVisible()) await menuButton.click();
    await page.getByRole("link", { name: action }).click();
    await expect(page).toHaveURL(new RegExp(catalog + "\\?category=power-bi$"));
    await expect(page.locator(".project-tile")).toHaveCount(10);
    await expect(page.locator('.project-tile h2 a[href*="demo-"]')).toHaveCount(8);
  }
});

test("R2/R3 catálogo preserva filtros, idioma e modo de visualização na URL", async ({ page }) => {
  await page.goto("/projetos");
  await expect(page.locator(".project-tile")).toHaveCount(47);
  await page.getByRole("combobox", { name: "Tecnologia", exact: true }).selectOption("Python");
  await expect(page.locator(".project-tile")).toHaveCount(13);
  await page.getByRole("combobox", { name: "Tecnologia", exact: true }).selectOption("Power Apps");
  await page.getByRole("combobox", { name: "Categoria", exact: true }).selectOption("power-apps");
  await expect(page.locator(".project-tile")).toHaveCount(5);
  await page.getByRole("combobox", { name: "Contexto", exact: true }).selectOption("pessoal");
  await expect(page.getByRole("heading", { name: "Nenhum projeto encontrado" })).toBeVisible();
  await page.getByRole("button", { name: "Limpar filtros" }).first().click();
  await page.getByRole("searchbox").fill("bolao");
  await page.getByRole("button", { name: "Lista" }).click();
  await expect(page).toHaveURL(/q=bolao.*view=list/);
  await expect(page.locator(".project-tile")).toHaveCount(1);
  await page.getByRole("link", { name: "Bolão da Copa do Mundo 2026" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bolão da Copa do Mundo 2026");
  await expect(page.locator("#visao-geral p")).toContainText("eliminatórias");
  await expect(page.locator("#funcionalidades li")).toHaveCount(3);
  await expect(page.locator("#aprendizado")).toHaveCount(0);
  await page.getByRole("link", { name: "EN English" }).click();
  await expect(page).toHaveURL(/\/en\/project\/bolao-copa-2026\?catalog=/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("2026 World Cup Prediction Pool");
  await expect(page.locator("#visao-geral p")).toContainText("knockout");
  await expect(page.locator("#funcionalidades li").first()).toContainText("Register participants");
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL(/\/en\/projects\?q=bolao&view=list/);
  await page.getByRole("searchbox").fill("prediction");
  await expect(page.locator(".project-tile")).toHaveCount(1);
  await page.reload();
  await expect(page.getByRole("searchbox")).toHaveValue("prediction");
});

test("R4/AB-03 simulações alteram o fluxo, cronograma e transcrição", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByText("Simulation · fictional data")).toHaveCount(4);
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(page.getByText("3 records checked", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Issue$/ }).click();
  await expect(page.getByText("Sample CT-e and MDF-e issued")).toBeVisible();
  await page.getByRole("button", { name: "Restart" }).click();
  await expect(page.getByText("3 sample records received")).toBeVisible();
  await page.getByRole("combobox", { name: "Team size" }).selectOption("2");
  await page.getByRole("combobox", { name: "Priority" }).selectOption("data");
  await expect(page.locator(".gantt > div").first()).toContainText("Data");
  await expect(page.locator(".gantt > div").last()).toContainText("11 wk");
  await expect(page.locator(".gantt > div").first()).toContainText("4 → 4 wk");
  await page.getByRole("button", { name: "Restore plan" }).click();
  await expect(page.locator(".gantt > div").first()).toContainText("Portal");
  const line = page.getByRole("button", { name: /First, validate/ });
  await line.click();
  await expect(line).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Play audio" }).click();
  await expect(page.locator("audio")).toHaveAttribute("src", "/audio/en-1.mp3");
  await expect(page.getByRole("button", { name: "Pause audio" })).toBeVisible();
});

test("oito estudos de Power BI sem incorporação nos dois idiomas", async ({ page }) => {
  const reportRequests: string[] = [];
  page.on("request", request => {
    if (new URL(request.url()).hostname.endsWith(".powerbi.com")) reportRequests.push(request.url());
  });
  for (const [path, title, note] of [
    ["/dashboards", "Estudos de Power BI", "O relatório original é reservado por confidencialidade."],
    ["/en/dashboards", "Power BI case studies", "The original report is withheld for confidentiality."],
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: title + "." })).toBeVisible();
    const links = page.locator(".project-tile h2 a");
    await expect(links).toHaveCount(8);
    const paths = await links.evaluateAll(nodes => nodes.map(node => node.getAttribute("href")!));
    await links.first().click();
    for (const [index, study] of paths.entries()) {
      if (index > 0) await page.goto(study);
      await expect(page.getByText(note, { exact: true })).toBeVisible();
      await expect(page.locator("#problema, #participacao, #solucao, #fluxo")).toHaveCount(4);
      await expect(page.locator("#funcionalidades li")).toHaveCount(3);
      await expect(page.locator("iframe, a[href*=\"powerbi.com\"]")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
    }
  }
  expect(reportRequests).toEqual([]);
});

test("R1 acessibilidade nos temas e movimento reduzido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/en/projects", "/dashboards", "/en/project/demo-turnover", "/en/project/viagem-automatizada"]) {
    await page.goto(path);
    for (const isLight of [false, true]) {
      const theme = page.getByRole("button", { name: path.startsWith("/en") ? "Light theme" : "Tema claro" });
      if ((await theme.getAttribute("aria-pressed")) !== String(isLight)) await theme.click();
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.filter(item => item.impact === "critical" || item.impact === "serious")).toEqual([]);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  }
  await page.goto("/");
  await expect(page.locator(".ribbon-canvas")).not.toHaveAttribute("data-active", "true");
  await page.screenshot({ path: `.reports/k1-${test.info().project.name}.png` });
});

test("R2/R5 erro localizado, contato e metadados", async ({ page, context, request }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copiar e-mail" }).click();
  await expect(page.getByText("E-mail copiado.")).toBeVisible();
  await expect(page.locator("link[rel=alternate][hreflang=en]")).toHaveAttribute("href", /\/en$/);
  const card = await request.get("/share/card?kind=case&lang=en&slug=viagem-automatizada");
  expect(card.ok()).toBe(true);
  expect(card.headers()["content-type"]).toContain("image/png");
  const missing = await page.goto("/en/unknown-page");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("R2/R5 retrato, filtros públicos e aplicação", async ({ page }) => {
  await page.goto("/");
  const portrait = page.getByRole("img", { name: "Retrato de Kauan Tavares" });
  await portrait.scrollIntoViewIfNeeded();
  await expect.poll(() => portrait.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".feature").filter({ hasText: "Sonora" }).locator(".kicker")).toHaveText("Áudio e IA");
  await expect(page.locator(".feature").filter({ hasText: "Plataforma de Gestão" }).locator(".kicker")).toHaveText("Planejamento e IA");
  await page.goto("/projetos");
  const filter = page.getByRole("combobox", { name: "Acesso", exact: true });
  await filter.selectOption("github");
  await expect(page.locator(".project-tile")).toHaveCount(16);
  await filter.selectOption("demo");
  await expect(page.locator(".project-tile")).toHaveCount(4);
  await page.getByRole("link", { name: "K1 Cinema" }).click();
  await expect(page.locator(".case-actions").getByText("Acessar aplicação")).toHaveAttribute("href", "https://k1-omdb-movie.vercel.app/");
  await page.getByRole("link", { name: "Todos os projetos" }).click();
  await expect(filter).toHaveValue("demo");
});

test("R3/AB-02 motorista e central respeitam a sequência de conferência", async ({ page }) => {
  await page.goto("/en/project/central-emissao-documentos");
  const click = (name: string) => page.getByRole("button", { name, exact: true }).click();
  await expect(page.locator(".case-actions a")).toHaveCount(0);
  await click("Document desk");
  await expect(page.getByText("Queue empty")).toBeVisible();
  await click("Driver");
  await click("Submit request");
  await click("Go to desk");
  await expect(page.getByText("Confirm ERP issuance")).toHaveCount(0);
  await click("Check invoices");
  await click("Confirm ERP issuance");
  await click("View as driver");
  await expect(page.getByText("Documents available")).toBeVisible();
  await click("New trip");
  await expect(page.getByText("Draft")).toBeVisible();
});

test("R4/AB-03 sincronização e transcrição mesmo sem áudio", async ({ page }) => {
  await page.goto("/projeto/sonora-inteligencia-vocal");
  await page.getByRole("button", { name: "Reproduzir áudio" }).click();
  await expect(page.locator("audio")).toHaveAttribute("src", "/audio/pt-br-1.mp3");
  await expect(page.locator(".transcript button").nth(1)).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Pausar áudio" }).click();
  await page.route("**/audio/pt-br-2.mp3", route => route.abort());
  await page.locator(".transcript button").nth(2).click();
  await page.getByRole("button", { name: "Reproduzir áudio" }).click();
  await expect(page.getByText(/O áudio está indisponível/)).toBeVisible();
  await expect(page.locator(".transcript button")).toHaveCount(3);
});

test("R5 larguras compactas sem rolagem horizontal", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 430]) {
    await page.setViewportSize({ width, height: 840 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
