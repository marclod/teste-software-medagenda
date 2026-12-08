const supertest = require("supertest");
const {
  criarApi, dadosMedico, exigirStatus, inicioApos, inicioEm, idDe,
} = require("../utils/medagenda.cjs");

const { testarFalhaConhecida, testarStatusComFalhaConhecida } = require("./falha-conhecida.cjs");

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

async function agendarNoBloco(hora) {
  const medico = await api.criarUsuario(admin, dadosMedico({ inicio: "09:00", fim: "10:00", duracao: 30 }));
  const ficha = await api.criarPaciente(admin);
  const inicio = inicioEm(4, hora);

  const resposta = await api.chamar("post", "/consultas", admin)
    .send({ pacienteId: ficha._id, medicoId: medico._id, inicio });
  return { resposta, inicio };
}

test.each([
  ["termina exatamente no fim do bloco", "09:30", 201],
  ["começaria antes do bloco", "08:59", 422],
])("RN07: consulta que %s", async (_caso, hora, status) => {
  const { resposta, inicio } = await agendarNoBloco(hora);
  expect(resposta.status).toBe(status);
  if (status === 201) {
    expect(resposta.body.fim).toBe(new Date(Date.parse(inicio) + 30 * 60_000).toISOString());
    expect(resposta.body.status).toBe("AGENDADA");
  }
});

testarStatusComFalhaConhecida(
  "RN07: consulta que terminaria depois do fim do bloco",
  "DEF-010, issue #18",
  { esperado: 422, observado: 201 },
  async () => (await agendarNoBloco("09:31")).resposta,
);

async function agendarComSobreposicao(deslocamentoMinutos) {
  const medico = await api.criarUsuario(admin, dadosMedico({ inicio: "09:00", fim: "12:00", duracao: 30 }));
  const primeira = await api.criarPaciente(admin);
  const segunda = await api.criarPaciente(admin);
  const inicio = inicioEm(4, "09:00");
  const segundoInicio = new Date(Date.parse(inicio) + deslocamentoMinutos * 60_000).toISOString();
  await api.agendar(admin, primeira, medico, inicio);

  return api.chamar("post", "/consultas", admin)
    .send({ pacienteId: segunda._id, medicoId: medico._id, inicio: segundoInicio });
}

test("RN07: rejeita sobreposição total de horários para o mesmo médico", async () => {
  expect((await agendarComSobreposicao(0)).status).toBe(409);
});

testarStatusComFalhaConhecida(
  "RN07: rejeita sobreposição parcial de horários para o mesmo médico",
  "DEF-011, issue #19",
  { esperado: 409, observado: 201 },
  () => agendarComSobreposicao(15),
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

async function agendarPeloPortal(minutos) {
  const { ficha, medico, token } = await prepararPortal();
  const inicio = inicioApos(minutos);
  const resposta = await api.chamar("post", "/consultas", token).send({ medicoId: medico._id, inicio });
  return { ficha, resposta };
}

test("RN08: portal com antecedência acima de 2 h", async () => {
  const { ficha, resposta } = await agendarPeloPortal([121, 136, 151]);
  expect(resposta.status).toBe(201);
  expect(idDe(resposta.body.paciente)).toBe(ficha._id);
});

testarStatusComFalhaConhecida(
  "RN08: portal com antecedência abaixo de 2 h",
  "DEF-012, issue #20",
  { esperado: 422, observado: 201 },
  async () => (await agendarPeloPortal([119, 104, 89])).resposta,
);

async function solicitarQuartaConsulta(situacao) {
  const { ficha, medico, token } = await prepararPortal();
  const primeira = await api.agendar(admin, ficha, medico, inicioEm(4));
  if (situacao === "CONFIRMADA") {
    const resposta = await api.chamar("patch", `/consultas/${primeira._id}/confirmar`, admin);
    expect(exigirStatus(resposta, 200, "Confirmar primeira consulta").status).toBe(situacao);
  }
  await api.agendar(admin, ficha, medico, inicioEm(5));
  const terceira = await api.agendar(admin, ficha, medico, inicioEm(6));
  expect(terceira.status).toBe("AGENDADA");

  return api.chamar("post", "/consultas", token)
    .send({ medicoId: medico._id, inicio: inicioEm(7) });
}

test("RN09: quarta consulta futura é recusada com uma das três na situação AGENDADA", async () => {
  expect((await solicitarQuartaConsulta("AGENDADA")).status).toBe(422);
});

testarStatusComFalhaConhecida(
  "RN09: quarta consulta futura é recusada com uma das três na situação CONFIRMADA",
  "DEF-013, issue #21",
  { esperado: 422, observado: 201 },
  () => solicitarQuartaConsulta("CONFIRMADA"),
);

async function solicitarRetorno(agendada) {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const ficha = await api.criarPaciente(admin);
  if (agendada) await api.agendar(admin, ficha, medico, inicioEm(4));

  return api.chamar("post", "/consultas", admin)
    .send({ pacienteId: ficha._id, medicoId: medico._id, inicio: inicioEm(5), tipo: "RETORNO" });
}

test("RN10: retorno sem consulta realizada é recusado (agendada anterior: false)", async () => {
  expect((await solicitarRetorno(false)).status).toBe(422);
});

testarStatusComFalhaConhecida(
  "RN10: retorno sem consulta realizada é recusado (agendada anterior: true)",
  "DEF-004, issue #12",
  { esperado: 422, observado: 201 },
  () => solicitarRetorno(true),
);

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

testarStatusComFalhaConhecida(
  "RN11: médico da consulta não pode iniciar atendimento em outro dia",
  "DEF-025, issue #36",
  { esperado: 422, observado: 200 },
  async () => {
    const dados = dadosMedico();
    const medico = await api.criarUsuario(admin, dados);
    const { token } = await api.login(dados);
    const ficha = await api.criarPaciente(admin);
    const consulta = await api.agendar(admin, ficha, medico, inicioEm());
    const rota = `/consultas/${consulta._id}`;
    const confirmacao = await api.chamar("patch", `${rota}/confirmar`, admin);
    expect(exigirStatus(confirmacao, 200, "Confirmar consulta futura").status).toBe("CONFIRMADA");

    return api.chamar("patch", `${rota}/iniciar`, token);
  },
);

async function cancelarPeloPortal(minutos) {
  const { ficha, medico, token } = await prepararPortal();
  const consulta = await api.agendar(admin, ficha, medico, inicioApos(minutos));
  const rota = `/consultas/${consulta._id}`;
  const resposta = await api.chamar("patch", `${rota}/cancelar`, token).send({ motivo: "Cancelamento de teste" });
  const detalhe = await api.chamar("get", rota, token);
  const situacao = exigirStatus(detalhe, 200, "Consultar estado após tentativa").status;
  return { status: resposta.status, situacao };
}

test("RN12: cancelamento pelo paciente acima de 24 h", async () => {
  const resultado = await cancelarPeloPortal([1441, 1456, 1471]);
  expect(resultado).toEqual({ status: 200, situacao: "CANCELADA" });
});

const cancelamentoRecusado = { status: 422, situacao: "AGENDADA" };
const cancelamentoAceito = { status: 200, situacao: "CANCELADA" };

testarFalhaConhecida(
  "RN12: cancelamento pelo paciente abaixo de 24 h",
  "DEF-023, issue #31",
  async () => {
    const resultado = await cancelarPeloPortal([1439, 1424, 1409]);
    expect([cancelamentoRecusado, cancelamentoAceito]).toContainEqual(resultado);
    return resultado;
  },
  (resultado) => expect(resultado).toEqual(cancelamentoRecusado),
);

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
