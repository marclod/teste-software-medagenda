const { expect } = require("@playwright/test");

class NovaConsultaPage {
  constructor(page) {
    this.page = page;
    this.medico = page.getByLabel("Médico");
    this.data = page.getByLabel("Data");
    this.horarios = page.getByRole("group", { name: "Horários livres" });
  }

  async abrir() {
    await this.page.goto("/consultas/nova");
    await expect(this.page.getByRole("heading", { name: "Agendar consulta" })).toBeVisible();
  }

  async escolherMedico(nome) {
    const opcao = this.medico.locator("option", { hasText: nome });
    await this.medico.selectOption({ label: await opcao.innerText() });
  }

  async escolherData(dataISO) {
    await this.data.fill(dataISO);
  }
}

module.exports = { NovaConsultaPage };
