const { test } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const contas = require("../support/contas");

for (const [perfil, conta] of Object.entries(contas)) {
  test(`login e logout: ${perfil} (RF01)`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.entrar(conta);
    await login.sair();
  });
}