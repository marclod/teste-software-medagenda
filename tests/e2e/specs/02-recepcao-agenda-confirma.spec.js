const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { NovaConsultaPage } = require("../pages/NovaConsultaPage");
const { ConsultaPage } = require("../pages/ConsultaPage");
const contas = require("../support/contas");
const { proximoDiaUtil } = require("../support/datas");
const { novaSessao, criarPaciente } = require("../support/api");

function horaDoEncaixe(livres) {
  const minutos = livres.map(h => {
    const [hh, mm] = h.split(":").map(Number);
    return hh * 60 + mm;
  });
  for (let i = 0; i < minutos.length - 1; i++) {
    if (minutos[i + 1] - minutos[i] === 30) {
      const m = minutos[i] + 15;
      return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    }
  }
  return null;
}

test.describe("recepção agenda e confirma consulta (RF05, RF07, RN11)", () => {
  let paciente;

  test.beforeEach(async ({ page }) => {
    const api = await novaSessao(contas.secretaria);
    paciente = await criarPaciente(api, `QA Recepcao ${Date.now()}`);
    await api.dispose();
    await new LoginPage(page).entrar(contas.secretaria);
  });

  test("horário livre", async ({ page }) => {
    const nova = new NovaConsultaPage(page);
    const consulta = new ConsultaPage(page);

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

  test("encaixe com horário digitado", async ({ page }) => {
    const nova = new NovaConsultaPage(page);
    const consulta = new ConsultaPage(page);

    await nova.abrir();
    await nova.escolherPaciente(paciente.nome);
    await nova.escolherMedico("Helena Costa");
    await nova.escolherData(proximoDiaUtil(3));
    const hora = horaDoEncaixe(await nova.horariosLivres());
    expect(hora, "precisa de dois horarios livres seguidos para o encaixe").not.toBeNull();
    await nova.preencherEncaixe(hora);
    await nova.confirmar();

    await consulta.esperarMensagem("Consulta agendada com sucesso.");
    await consulta.esperarSituacao("Agendada");
    await expect(page.getByRole("heading", { name: /^Consulta de/ })).toContainText(hora);

    await consulta.confirmar();
    await consulta.esperarMensagem("Consulta confirmada.");
    await consulta.esperarSituacao("Confirmada");
  });
});