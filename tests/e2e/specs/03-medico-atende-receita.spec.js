const fs = require("fs");
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { ConsultaPage } = require("../pages/ConsultaPage");
const contas = require("../support/contas");
const { novaSessao, criarConsultaConfirmadaDeHoje } = require("../support/api");

test("médico atende, registra prontuário e emite receita (RF08, RF09, RN11, RN13, RN14)", async ({ page }, testInfo) => {
  const api = await novaSessao(contas.secretaria);
  const alvo = await criarConsultaConfirmadaDeHoje(api, "Helena Costa");
  await api.dispose();
  test.skip(!alvo, "Dra. Helena sem horario livre hoje (fim de semana ou fim do expediente)");

  const login = new LoginPage(page);
  const consulta = new ConsultaPage(page);

  await login.entrar(contas.helena);
  await consulta.abrir(alvo._id);
  await consulta.esperarSituacao("Confirmada");

  await consulta.iniciarAtendimento();
  await consulta.esperarMensagem("Atendimento iniciado.");
  await consulta.esperarSituacao("Em atendimento");

  await consulta.preencherProntuario({
    queixa: "Dor de garganta há 3 dias",
    diagnostico: "Faringite aguda",
    medicamento: "Amoxicilina 500 mg",
    posologia: "1 comprimido de 8 em 8 horas por 7 dias",
  });

  await consulta.finalizarAtendimento();
  await consulta.esperarMensagem("Atendimento finalizado.");
  await consulta.esperarSituacao("Realizada");

  const download = await consulta.baixarPdf("Receita (PDF)");
  expect(download.suggestedFilename()).toBe("receita.pdf");
  const arquivo = testInfo.outputPath("receita.pdf");
  await download.saveAs(arquivo);
  const conteudo = fs.readFileSync(arquivo);
  expect(conteudo.subarray(0, 4).toString()).toBe("%PDF");
  await testInfo.attach("receita.pdf", { path: arquivo, contentType: "application/pdf" });
});