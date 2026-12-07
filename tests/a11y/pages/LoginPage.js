const { expect } = require("@playwright/test");

class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByLabel("E-mail");
    this.senha = page.getByLabel("Senha");
    this.botaoEntrar = page.getByRole("button", { name: "Entrar" });
  }

  async abrir() {
    await this.page.goto("/login");
  }

  async entrar(conta) {
    await this.abrir();
    await this.email.fill(conta.email);
    await this.senha.fill(conta.senha);
    await this.botaoEntrar.click();
    await expect(this.page.getByRole("heading", { name: /^Olá,/ })).toBeVisible();
  }

  async sair() {
    await this.page.getByRole("button", { name: "Sair" }).click();
    await expect(this.botaoEntrar).toBeVisible();
  }
}

module.exports = { LoginPage };
