const supertest = require("supertest");
const { criarApi, dadosMedico, exigirStatus, horarioBrasilia, inicioEm } = require("../utils/medagenda.cjs");

const api = criarApi(supertest);
let admin;

beforeAll(async () => {
  admin = (await api.login("ADMIN")).token;
});

test("RN15: marcar todas como lidas zera uma caixa com mais de dez notificações", async () => {
  const { ficha, sessao } = await api.criarPacienteComConta(admin);
  const medico = await api.criarUsuario(admin, dadosMedico());

  for (let dias = 4; dias < 10; dias += 1) {
    const consulta = await api.agendar(admin, ficha, medico, inicioEm(dias));
    const cancelamento = await api.chamar("patch", `/consultas/${consulta._id}/cancelar`, admin)
      .send({ motivo: "Preparar notificações de teste" });
    exigirStatus(cancelamento, 200, "Cancelar a consulta de teste");
  }

  const token = sessao.token;
  const antes = await api.chamar("get", "/notificacoes/contagem", token);
  expect(exigirStatus(antes, 200, "Contagem inicial").naoLidas).toBe(12);

  const leitura = await api.chamar("patch", "/notificacoes/lidas", token);
  const depois = await api.chamar("get", "/notificacoes/contagem", token);
  expect(leitura.status).toBe(200);
  expect(exigirStatus(depois, 200, "Contagem após marcar todas").naoLidas).toBe(0);
});

test.each(["dor no peito", "DOR NO PEITO", "CONVULSÃO", "CONVULSAO"])(
  "RN18: o assistente local orienta SAMU 192 em mensagem de urgência «%s»",
  async (mensagem) => {
    const { sessao } = await api.criarPacienteComConta(admin);
    const resposta = await api.chamar("post", "/chat", sessao.token).send({ mensagem });
    const { texto } = exigirStatus(resposta, 201, "Resposta do assistente local");
    expect(texto).toMatch(/SAMU/i);
    expect(texto).toMatch(/\b192\b/);
  },
);

test("RN18: a próxima consulta é a mais próxima no tempo", async () => {
  const { ficha, sessao } = await api.criarPacienteComConta(admin);
  const medico = await api.criarUsuario(admin, dadosMedico());
  const proxima = await api.agendar(admin, ficha, medico, inicioEm(4));
  await api.agendar(admin, ficha, medico, inicioEm(7));

  const resposta = await api.chamar("post", "/chat", sessao.token).send({ mensagem: "Qual é a minha próxima consulta?" });
  const { texto } = exigirStatus(resposta, 201, "Próxima consulta no assistente");
  const { dataBR, hora } = horarioBrasilia(proxima.inicio);
  expect(texto.replace(/,\s*/g, " ")).toContain(`${dataBR} ${hora}`);
});
