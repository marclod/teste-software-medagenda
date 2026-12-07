const { expect } = require("@playwright/test");

class ConsultaPage {
  constructor(page) {
    this.page = page;
    this.situacao = page.locator(".cabecalho-pagina .selo");
    this.avisoOk = page.getByRole("status");
    this.avisoErro = page.getByRole("alert");
  }

  async abrir(id) {
    await this.page.goto(`/consultas/${id}`);
    await expect(this.page.getByRole("heading", { name: /^Consulta de/ })).toBeVisible();
  }

  async idDaUrl() {
    return this.page.url().split("/").pop();
  }

  async esperarSituacao(texto) {
    await expect(this.situacao).toHaveText(texto);
  }

  async esperarMensagem(texto) {
    await expect(this.avisoOk.filter({ hasText: texto })).toBeVisible();
  }

  async confirmar() {
    await this.page.getByRole("button", { name: "Confirmar", exact: true }).click();
  }

  async cancelar(motivo) {
    await this.page.getByRole("button", { name: "Cancelar consulta" }).click();
    await this.page.getByLabel("Motivo do cancelamento").fill(motivo);
    await this.page.getByRole("button", { name: "Confirmar cancelamento" }).click();
  }

  async iniciarAtendimento() {
    await this.page.getByRole("button", { name: "Iniciar atendimento" }).click();
  }

  async preencherProntuario({ queixa, diagnostico, medicamento, posologia }) {
    await this.page.getByLabel("Queixa principal").fill(queixa);
    await this.page.getByLabel("Diagnóstico").fill(diagnostico);
    await this.page.getByRole("button", { name: "+ Medicamento" }).click();
    await this.page.getByLabel("Medicamento 1").fill(medicamento);
    await this.page.getByLabel("Posologia 1").fill(posologia);
    await this.page.getByRole("button", { name: "Salvar prontuário" }).click();
    await this.esperarMensagem("Prontuário salvo.");
  }

  async finalizarAtendimento() {
    await this.page.getByRole("button", { name: "Finalizar atendimento" }).click();
  }

  async baixarPdf(nomeBotao) {
    const espera = this.page.waitForEvent("download");
    await this.page.getByRole("button", { name: nomeBotao }).click();
    return espera;
  }
}

module.exports = { ConsultaPage };