const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
const { LoginPage } = require("../pages/LoginPage");
const { NovaConsultaPage } = require("../pages/NovaConsultaPage");
const contas = require("../support/contas");
const { proximoDiaUtil } = require("../support/datas");
const { novaSessao, zerarNotificacoes } = require("../support/api");

const WCAG_21_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const DEFEITO_SINO = "DEF-031: botão do sino sem nome acessível";

async function verificarAcessibilidade(page, testInfo, tela) {
  const resultado = await new AxeBuilder({ page }).withTags(WCAG_21_AA).analyze();
  await testInfo.attach(`axe-${tela}.json`, {
    body: JSON.stringify(resultado.violations, null, 2),
    contentType: "application/json",
  });
  const problemas = resultado.violations.map(v => `${v.id} (${v.impact}): ${v.help} [${v.nodes.length}]`);
  expect(problemas, `violações na tela ${tela}`).toEqual([]);
}

test.describe("acessibilidade WCAG 2.1 AA (RNF04)", () => {
  test("tela de login", async ({ page }, testInfo) => {
    await new LoginPage(page).abrir();
    await expect(page.getByRole("button", { name: "Entrar" })).toBeVisible();
    await verificarAcessibilidade(page, testInfo, "login");
  });

  test.describe("telas do paciente", () => {
    test.beforeEach(async ({ page }) => {
      const api = await novaSessao(contas.luiza);
      await zerarNotificacoes(api);
      await api.dispose();
      await new LoginPage(page).entrar(contas.luiza);
    });

    test("tela de agendar consulta", async ({ page }, testInfo) => {
      test.fail(true, DEFEITO_SINO);
      const nova = new NovaConsultaPage(page);
      await nova.abrir();
      await nova.escolherMedico("Helena Costa");
      await nova.escolherData(proximoDiaUtil(2));
      await expect(nova.horarios.getByRole("button").first()).toBeVisible();
      await verificarAcessibilidade(page, testInfo, "agendar");
    });

    test("tela de notificações", async ({ page }, testInfo) => {
      test.fail(true, DEFEITO_SINO);
      await page.goto("/notificacoes");
      await expect(page.getByRole("heading", { name: "Notificações" })).toBeVisible();
      await verificarAcessibilidade(page, testInfo, "notificacoes");
    });

    test("tela do assistente virtual", async ({ page }, testInfo) => {
      test.fail(true, DEFEITO_SINO);
      await page.goto("/assistente");
      await expect(page.getByRole("heading", { name: "Assistente virtual" })).toBeVisible();
      await verificarAcessibilidade(page, testInfo, "assistente");
    });
  });
});
