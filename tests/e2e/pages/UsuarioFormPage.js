const { expect } = require("@playwright/test");

class UsuarioFormPage {
  constructor(page) {
    this.page = page;
    this.perfil = page.getByLabel("Perfil");
    this.nome = page.getByLabel("Nome", { exact: true });
    this.email = page.getByLabel("E-mail (login)");
    this.telefone = page.getByLabel("Telefone");
    this.senha = page.getByLabel("Senha inicial");
    this.botaoCriar = page.getByRole("button", { name: "Criar conta" });
  }

  async abrir() {
    await this.page.goto("/usuarios/novo");
    await expect(this.page.getByRole("heading", { name: "Nova conta de acesso" })).toBeVisible();
  }

  async criarConta({ perfil, nome, email, telefone, senha }) {
    await this.perfil.selectOption({ label: perfil });
    await this.nome.fill(nome);
    await this.email.fill(email);
    if (telefone) await this.telefone.fill(telefone);
    await this.senha.fill(senha);
    await this.botaoCriar.click();
  }
}

module.exports = { UsuarioFormPage };