const { expect } = require("@playwright/test");

class RelatoriosPage {
  constructor(page) {
    this.page = page;
    this.de = page.getByLabel("De");
    this.ate = page.getByLabel("Até");
    this.botaoAplicar = page.getByRole("button", { name: "Aplicar" });
    this.botaoExportar = page.getByRole("button", { name: "Exportar PDF" });
  }

  async abrir() {
    await this.page.goto("/relatorios");
    await expect(this.page.getByRole("heading", { name: "Relatórios" })).toBeVisible();
  }

  async abrirAba(nome) {
    await this.page.getByRole("tab", { name: nome }).click();
    await expect(this.page.getByRole("tab", { name: nome })).toHaveAttribute("aria-selected", "true");
  }

  async filtrarPeriodo(inicioISO, fimISO) {
    await this.de.fill(inicioISO);
    await this.ate.fill(fimISO);
    await this.botaoAplicar.click();
  }

  indicador(rotulo) {
    return this.page.locator(".indicador", { hasText: rotulo }).locator(".indicador-valor");
  }

  async exportarPdf() {
    await expect(this.botaoExportar).toBeEnabled();
    const espera = this.page.waitForEvent("download");
    await this.botaoExportar.click();
    return espera;
  }
}

module.exports = { RelatoriosPage };