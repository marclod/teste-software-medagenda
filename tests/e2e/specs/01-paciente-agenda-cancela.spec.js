const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { NovaConsultaPage } = require("../pages/NovaConsultaPage");
const { ConsultaPage } = require("../pages/ConsultaPage");
const contas = require("../support/contas");
const { proximoDiaUtil } = require("../support/datas");

test("paciente agenda e cancela uma consulta pelo portal (RF06, RF07, RN12)", async ({ page }) => {
  const login = new LoginPage(page);
  const nova = new NovaConsultaPage(page);
  const consulta = new ConsultaPage(page);

  const data = proximoDiaUtil(2);
  const [ano, mes, dia] = data.split("-");

  await login.entrar(contas.luiza);
  await nova.abrir();
  await nova.escolherMedico("Helena Costa");
  await nova.escolherData(data);
  const hora = await nova.escolherPrimeiroHorario();
  await nova.confirmar();

  await consulta.esperarMensagem("Consulta agendada com sucesso.");
  await consulta.esperarSituacao("Agendada");
  await expect(page.getByRole("heading", { name: /^Consulta de/ })).toContainText(`${dia}/${mes}/${ano}`);
  await expect(page.getByRole("heading", { name: /^Consulta de/ })).toContainText(hora);

  await consulta.cancelar("Imprevisto no trabalho");
  await consulta.esperarMensagem("Consulta cancelada.");
  await consulta.esperarSituacao("Cancelada");
  await expect(page.getByRole("button", { name: "Cancelar consulta" })).toHaveCount(0);
});