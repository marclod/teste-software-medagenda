const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { UsuarioFormPage } = require("../pages/UsuarioFormPage");
const contas = require("../support/contas");

test("administrador cria uma conta de secretária e ela consegue entrar (RF02, RN01, RN03)", async ({ page }) => {
  const login = new LoginPage(page);
  const form = new UsuarioFormPage(page);

  const sufixo = Date.now();
  const nova = {
    perfil: "Secretária(o)",
    nome: `QA Recepcao ${sufixo}`,
    email: `qa.recepcao.${sufixo}@medagenda.dev`,
    telefone: "(83) 99111-2233",
    senha: "Teste@2026",
  };

  await login.entrar(contas.admin);
  await form.abrir();
  await form.criarConta(nova);

  await expect(page).toHaveURL(/\/usuarios$/);
  await expect(page.getByRole("cell", { name: nova.email })).toBeVisible();

  await login.sair();
  await login.entrar({ email: nova.email, senha: nova.senha });
  await expect(page.getByRole("heading", { name: "Olá, QA" })).toBeVisible();
});