const { test } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { NovaConsultaPage } = require("../pages/NovaConsultaPage");
const { ConsultaPage } = require("../pages/ConsultaPage");
const contas = require("../support/contas");
const { proximoDiaUtil } = require("../support/datas");
const { novaSessao, criarPaciente } = require("../support/api");

test("recepção agenda e confirma consulta (RF05, RF07, RN11)", async ({ page }) => {
  const api = await novaSessao(contas.secretaria);
  const paciente = await criarPaciente(api, `QA Recepcao ${Date.now()}`);
  await api.dispose();

  const login = new LoginPage(page);
  const nova = new NovaConsultaPage(page);
  const consulta = new ConsultaPage(page);

  await login.entrar(contas.secretaria);
  await nova.abrir();
  await nova.escolherPaciente(paciente.nome);
  await nova.escolherMedico("Helena Costa");
  await nova.escolherData(proximoDiaUtil(1));
  await nova.escolherPrimeiroHorario();
  await nova.confirmar();

  await consulta.esperarMensagem("Consulta agendada com sucesso.");
  await consulta.esperarSituacao("Agendada");

  await consulta.confirmar();
  await consulta.esperarMensagem("Consulta confirmada.");
  await consulta.esperarSituacao("Confirmada");
});