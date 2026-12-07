const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const contas = require("../support/contas");
const { novaSessao } = require("../support/api");

for (const [perfil, conta] of Object.entries(contas)) {
  test(`login, painel, sino e logout: ${perfil} (RF01, RF10, RF11)`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.entrar(conta);

    const api = await novaSessao(conta);
    const { naoLidas } = await (await api.get("notificacoes/contagem")).json();
    await api.dispose();

    const contador = page.locator(".sino .sino-contador");
    if (naoLidas > 0) {
      await expect(contador).toHaveText(naoLidas > 99 ? "99+" : String(naoLidas));
    } else {
      await expect(contador).toHaveCount(0);
    }

    await login.sair();
  });
}