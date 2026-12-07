const fs = require("fs");
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { RelatoriosPage } = require("../pages/RelatoriosPage");
const contas = require("../support/contas");
const { hojeISO, primeiroDiaDoMesPassado } = require("../support/datas");

test.describe("exportação de relatórios em PDF (RF15)", () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).entrar(contas.admin);
  });

  test("relatório de consultas (RN16)", async ({ page }, testInfo) => {
    const relatorios = new RelatoriosPage(page);
    const inicio = primeiroDiaDoMesPassado();
    const fim = hojeISO();

    await relatorios.abrir();
    await relatorios.abrirAba("Consultas");
    await relatorios.filtrarPeriodo(inicio, fim);
    await expect(relatorios.indicador("Consultas")).not.toHaveText("0");

    const download = await relatorios.exportarPdf();
    expect(download.suggestedFilename()).toBe(`relatorio-consultas-${inicio}-a-${fim}.pdf`);
    const arquivo = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(arquivo);
    expect(fs.readFileSync(arquivo).subarray(0, 4).toString()).toBe("%PDF");
    await testInfo.attach("relatorio-consultas.pdf", { path: arquivo, contentType: "application/pdf" });
  });

  test("relatório financeiro (RN17)", async ({ page }, testInfo) => {
    const relatorios = new RelatoriosPage(page);
    const inicio = primeiroDiaDoMesPassado();
    const fim = hojeISO();

    await relatorios.abrir();
    await relatorios.abrirAba("Financeiro");
    await relatorios.filtrarPeriodo(inicio, fim);
    await expect(relatorios.indicador("Receita")).toContainText("R$");

    const download = await relatorios.exportarPdf();
    expect(download.suggestedFilename()).toBe(`relatorio-financeiro-${inicio}-a-${fim}.pdf`);
    const arquivo = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(arquivo);
    expect(fs.readFileSync(arquivo).subarray(0, 4).toString()).toBe("%PDF");
    await testInfo.attach("relatorio-financeiro.pdf", { path: arquivo, contentType: "application/pdf" });
  });
});