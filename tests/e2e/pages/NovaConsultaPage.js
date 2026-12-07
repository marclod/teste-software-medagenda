const { expect } = require("@playwright/test");

class NovaConsultaPage {
  constructor(page) {
    this.page = page;
    this.busca = page.getByLabel("Buscar paciente (nome ou CPF)");
    this.paciente = page.getByLabel("Paciente", { exact: true });
    this.medico = page.getByLabel("Médico");
    this.data = page.getByLabel("Data");
    this.motivo = page.getByLabel("Motivo da consulta");
    this.horarios = page.getByRole("group", { name: "Horários livres" });
    this.botaoConfirmar = page.getByRole("button", { name: "Confirmar agendamento" });
    this.encaixe = page.getByLabel("Encaixe (horário manual)");
  }

  async abrir() {
    await this.page.goto("/consultas/nova");
    await expect(this.page.getByRole("heading", { name: "Agendar consulta" })).toBeVisible();
  }

  async escolherPaciente(nome) {
    await this.busca.fill(nome);
    const opcao = this.paciente.locator("option", { hasText: nome });
    await expect(opcao).toHaveCount(1);
    await this.paciente.selectOption({ label: await opcao.innerText() });
  }

  async escolherMedico(nome) {
    const opcao = this.medico.locator("option", { hasText: nome });
    await this.medico.selectOption({ label: await opcao.innerText() });
  }

  async escolherData(dataISO) {
    await this.data.fill(dataISO);
  }

  async escolherPrimeiroHorario() {
    const primeiro = this.horarios.getByRole("button").first();
    await expect(primeiro).toBeVisible();
    const hora = (await primeiro.innerText()).trim();
    await primeiro.click();
    return hora;
  }

  async horariosLivres() {
    await expect(this.horarios.getByRole("button").first()).toBeVisible();
    return (await this.horarios.getByRole("button").allInnerTexts()).map(h => h.trim());
  }

  async preencherEncaixe(hora) {
    await this.encaixe.fill(hora);
  }

  async confirmar() {
    await this.botaoConfirmar.click();
    await expect(this.page).toHaveURL(/\/consultas\/[a-f0-9]{24}$/);
  }
}

module.exports = { NovaConsultaPage };