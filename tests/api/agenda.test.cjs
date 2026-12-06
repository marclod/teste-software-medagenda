const supertest = require("supertest");
const {
  criarApi, dadosMedico, exigirStatus, inicioApos, inicioEm, idDe,
} = require("../utils/medagenda.cjs");

const api = criarApi(supertest);
let admin;

beforeAll(async () => {
  admin = (await api.login("ADMIN")).token;
});

async function prepararPortal() {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const { ficha, sessao } = await api.criarPacienteComConta(admin);
  return { medico, ficha, token: sessao.token };
}

test.each([
  ["termina exatamente no fim do bloco", "09:30", 201],
  ["terminaria depois do fim do bloco", "09:31", 422],
  ["começaria antes do bloco", "08:59", 422],
])("RN07: consulta que %s", async (_caso, hora, status) => {
  const medico = await api.criarUsuario(admin, dadosMedico({ inicio: "09:00", fim: "10:00", duracao: 30 }));
  const ficha = await api.criarPaciente(admin);
  const inicio = inicioEm(4, hora);

  const resposta = await api.chamar("post", "/consultas", admin)
    .send({ pacienteId: ficha._id, medicoId: medico._id, inicio });
  expect(resposta.status).toBe(status);
  if (status === 201) {
    expect(resposta.body.fim).toBe(new Date(Date.parse(inicio) + 30 * 60_000).toISOString());
    expect(resposta.body.status).toBe("AGENDADA");
  }
});

test.each([["sobreposição total", "09:00"], ["sobreposição parcial", "09:15"]])(
  "RN07: rejeita %s de horários para o mesmo médico",
  async (_caso, hora) => {
    const medico = await api.criarUsuario(admin, dadosMedico({ inicio: "09:00", fim: "12:00", duracao: 30 }));
  const primeira = await api.criarPaciente(admin);
  const segunda = await api.criarPaciente(admin);
  const inicio = inicioEm(4, "09:00");
  const deslocamento = hora === "09:15" ? 15 * 60_000 : 0;
  const segundoInicio = new Date(Date.parse(inicio) + deslocamento).toISOString();
  await api.agendar(admin, primeira, medico, inicio);

    const resposta = await api.chamar("post", "/consultas", admin)
    .send({ pacienteId: segunda._id, medicoId: medico._id, inicio: segundoInicio });
    expect(resposta.status).toBe(409);
  },
);

test("RN07: horário cancelado pode ser agendado de novo", async () => {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const primeiraFicha = await api.criarPaciente(admin);
  const segundaFicha = await api.criarPaciente(admin);
  const inicio = inicioEm();
  const primeira = await api.agendar(admin, primeiraFicha, medico, inicio);
  const cancelada = await api.chamar("patch", `/consultas/${primeira._id}/cancelar`, admin)
    .send({ motivo: "Cancelamento de teste" });
  expect(exigirStatus(cancelada, 200, "Cancelar consulta de teste").status).toBe("CANCELADA");

  const substituta = await api.agendar(admin, segundaFicha, medico, inicio);
  expect(idDe(substituta.paciente)).toBe(segundaFicha._id);
  expect(substituta.inicio).toBe(inicio);
});

test.each([
  ["abaixo de 2 h", [119, 104, 89], 422],
  ["acima de 2 h", [121, 136, 151], 201],
])("RN08: portal com antecedência %s", async (_caso, minutos, status) => {
  const { ficha, medico, token } = await prepararPortal();
  const inicio = inicioApos(minutos);
  const resposta = await api.chamar("post", "/consultas", token).send({ medicoId: medico._id, inicio });
  expect(resposta.status).toBe(status);
  if (status === 201) expect(idDe(resposta.body.paciente)).toBe(ficha._id);
});

test.each(["AGENDADA", "CONFIRMADA"])(
  "RN09: quarta consulta futura é recusada com uma das três na situação %s",
  async (situacao) => {
    const { ficha, medico, token } = await prepararPortal();
    const primeira = await api.agendar(admin, ficha, medico, inicioEm(4));
    if (situacao === "CONFIRMADA") {
      const resposta = await api.chamar("patch", `/consultas/${primeira._id}/confirmar`, admin);
      expect(exigirStatus(resposta, 200, "Confirmar primeira consulta").status).toBe(situacao);
    }
    await api.agendar(admin, ficha, medico, inicioEm(5));
    const terceira = await api.agendar(admin, ficha, medico, inicioEm(6));
    expect(terceira.status).toBe("AGENDADA");

    const resposta = await api.chamar("post", "/consultas", token)
      .send({ medicoId: medico._id, inicio: inicioEm(7) });
    expect(resposta.status).toBe(422);
  },
);

test.each([false, true])("RN10: retorno sem consulta realizada é recusado (agendada anterior: %s)", async (agendada) => {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const ficha = await api.criarPaciente(admin);
  if (agendada) await api.agendar(admin, ficha, medico, inicioEm(4));

  const resposta = await api.chamar("post", "/consultas", admin)
    .send({ pacienteId: ficha._id, medicoId: medico._id, inicio: inicioEm(5), tipo: "RETORNO" });
  expect(resposta.status).toBe(422);
});

test("RN11: consulta cancelada não pode voltar para confirmada", async () => {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const ficha = await api.criarPaciente(admin);
  const consulta = await api.agendar(admin, ficha, medico, inicioEm());
  const rota = `/consultas/${consulta._id}`;
  const cancelamento = await api.chamar("patch", `${rota}/cancelar`, admin).send({ motivo: "Teste de estado final" });
  expect(exigirStatus(cancelamento, 200, "Cancelar consulta").status).toBe("CANCELADA");

  const tentativa = await api.chamar("patch", `${rota}/confirmar`, admin);
  expect(tentativa.status).toBe(422);
  const detalhe = await api.chamar("get", rota, admin);
  expect(exigirStatus(detalhe, 200, "Consultar o estado final").status).toBe("CANCELADA");
});

test("RN11: médico da consulta não pode iniciar atendimento em outro dia", async () => {
  const dados = dadosMedico();
  const medico = await api.criarUsuario(admin, dados);
  const { token } = await api.login(dados);
  const ficha = await api.criarPaciente(admin);
  const consulta = await api.agendar(admin, ficha, medico, inicioEm());
  const rota = `/consultas/${consulta._id}`;
  const confirmacao = await api.chamar("patch", `${rota}/confirmar`, admin);
  expect(exigirStatus(confirmacao, 200, "Confirmar consulta futura").status).toBe("CONFIRMADA");

  const resposta = await api.chamar("patch", `${rota}/iniciar`, token);
  expect(resposta.status).toBe(422);
});

test.each([
  ["abaixo de 24 h", [1439, 1424, 1409], 422],
  ["acima de 24 h", [1441, 1456, 1471], 200],
])("RN12: cancelamento pelo paciente %s", async (_caso, minutos, status) => {
  const { ficha, medico, token } = await prepararPortal();
  const consulta = await api.agendar(admin, ficha, medico, inicioApos(minutos));
  const rota = `/consultas/${consulta._id}`;
  const resposta = await api.chamar("patch", `${rota}/cancelar`, token).send({ motivo: "Cancelamento de teste" });
  const detalhe = await api.chamar("get", rota, token);
  expect(resposta.status).toBe(status);
  expect(exigirStatus(detalhe, 200, "Consultar estado após tentativa").status)
    .toBe(status === 200 ? "CANCELADA" : "AGENDADA");
});

test("RN13: médico só registra prontuário durante o atendimento", async () => {
  const dados = dadosMedico();
  const medico = await api.criarUsuario(admin, dados);
  const { token } = await api.login(dados);
  const ficha = await api.criarPaciente(admin);
  const consulta = await api.agendar(admin, ficha, medico, inicioEm());

  const resposta = await api.chamar("put", `/consultas/${consulta._id}/prontuario`, token)
    .send({ diagnostico: "Registro fictício de QA", atestadoDias: 0 });
  expect(resposta.status).toBe(422);
});
