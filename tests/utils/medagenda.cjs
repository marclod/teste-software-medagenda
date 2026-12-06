const assert = require("node:assert/strict");
const { randomInt, randomUUID } = require("node:crypto");

const baseUrl = (process.env.MEDAGENDA_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const fuso = "America/Sao_Paulo";
const senhaTeste = "MedAgendaQa2026!";
const contas = {
  ADMIN: { email: "admin@medagenda.dev", senha: "Admin@2026" },
  SECRETARIA: { email: "joana.lima@medagenda.dev", senha: "Secretaria@2026" },
  MEDICO: { email: "helena.costa@medagenda.dev", senha: "Medico@2026" },
  PACIENTE: { email: "ana.souza@email.dev", senha: "Paciente@2026" },
  INATIVA: { email: "pedro.santos@medagenda.dev", senha: "Secretaria@2026" },
};

const formatoLocal = new Intl.DateTimeFormat("pt-BR", {
  timeZone: fuso, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
const formatoFuso = new Intl.DateTimeFormat("en-US", { timeZone: fuso, timeZoneName: "longOffset" });

function horarioBrasilia(valor = new Date()) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    formatoLocal.formatToParts(new Date(valor)).map(({ type, value }) => [type, value]),
  );
  return { data: `${year}-${month}-${day}`, dataBR: `${day}/${month}/${year}`, hora: `${hour}:${minute}` };
}

function somarDias(data, dias) {
  const referencia = new Date(`${data}T12:00:00Z`);
  referencia.setUTCDate(referencia.getUTCDate() + dias);
  return referencia.toISOString().slice(0, 10);
}

function inicioEm(dias = 4, hora = "10:00") {
  const dia = somarDias(horarioBrasilia().data, dias);
  const offset = formatoFuso.formatToParts(new Date(`${dia}T12:00:00Z`))
    .find(({ type }) => type === "timeZoneName").value.replace("GMT", "");
  return new Date(`${dia}T${hora}:00${offset}`).toISOString();
}

function inicioApos(minutosPreferidos) {
  // Preserva o lado do limite e usa uma alternativa se o primeiro horário cruza o fim do dia.
  const agora = Date.now();
  for (const minutos of minutosPreferidos) {
    const inicio = new Date(agora + minutos * 60_000);
    const { hora } = horarioBrasilia(inicio);
    if (hora < "23:44") return inicio.toISOString();
  }
  throw new Error("Nenhum horário cabe na agenda diária do médico de teste.");
}

function cpfFicticio() {
  const base = String(randomInt(700_000_000, 900_000_000)).split("").map(Number);
  for (const tamanho of [9, 10]) {
    const soma = base.reduce((total, digito, i) => total + digito * (tamanho + 1 - i), 0);
    const resto = (soma * 10) % 11;
    base.push(resto === 10 ? 0 : resto);
  }
  return base.join("");
}

const nomeQA = () => `QA-${randomUUID().slice(0, 12)}`;
const emailQA = () => `qa-${randomUUID()}@example.test`;
const diasSemana = [0, 1, 2, 3, 4, 5, 6];

function dadosPaciente() {
  return {
    nome: nomeQA(),
    cpf: cpfFicticio(),
    dataNascimento: inicioEm(-365 * 25, "12:00"),
    telefone: "(83) 99999-0000",
  };
}

function dadosUsuario(perfil = "SECRETARIA") {
  return { nome: nomeQA(), email: emailQA(), senha: senhaTeste, perfil };
}

function dadosMedico({ inicio = "00:00", fim = "23:59", duracao = 15 } = {}) {
  return {
    ...dadosUsuario("MEDICO"),
    crm: `CRM/PB ${randomInt(10000, 99999)}`,
    especialidade: "Clínica Geral",
    valorConsulta: 125.5,
    duracaoConsulta: duracao,
    agenda: diasSemana.map((diaSemana) => ({ diaSemana, inicio, fim })),
  };
}

function exigirStatus(resposta, status, operacao) {
  assert.equal(resposta.status, status, `${operacao}: HTTP ${resposta.status}, esperado ${status}.`);
  return resposta.body;
}

function criarApi(supertest) {
  const agente = supertest(baseUrl);

  function chamar(metodo, rota, token) {
    const req = agente[metodo](`/api${rota}`).timeout({ response: 5_000, deadline: 12_000 });
    return token ? req.set("Authorization", `Bearer ${token}`) : req;
  }

  function tentarLogin(credenciais) {
    const conta = typeof credenciais === "string" ? contas[credenciais] : credenciais;
    return chamar("post", "/auth/login").send({ email: conta.email, senha: conta.senha });
  }

  async function login(credenciais) {
    const resposta = await tentarLogin(credenciais);
    const sessao = exigirStatus(resposta, 200, "Login de conta de teste");
    assert.ok(typeof sessao.token === "string" && sessao.token.length > 0, "Login sem token");
    if (typeof credenciais === "string") {
      assert.equal(sessao.usuario.perfil, credenciais, "Perfil de demonstração divergente");
    }
    return sessao;
  }

  async function criarUsuario(admin, dados = dadosUsuario()) {
    const usuario = await chamar("post", "/usuarios", admin).send(dados);
    return exigirStatus(usuario, 201, `Preparação: criar usuário ${dados.perfil}`);
  }

  async function criarPaciente(token, dados = dadosPaciente()) {
    const ficha = await chamar("post", "/pacientes", token).send(dados);
    return exigirStatus(ficha, 201, "Preparação: criar ficha");
  }

  async function criarPacienteComConta(admin) {
    const ficha = await criarPaciente(admin);
    const credenciais = { ...dadosUsuario("PACIENTE"), pacienteId: ficha._id };
    await criarUsuario(admin, credenciais);
    return { ficha, credenciais, sessao: await login(credenciais) };
  }

  async function agendar(token, ficha, medico, inicio, extra = {}) {
    const resposta = await chamar("post", "/consultas", token)
      .send({ pacienteId: ficha._id, medicoId: medico._id, inicio, ...extra });
    return exigirStatus(resposta, 201, "Preparação: agendar consulta");
  }

  return { chamar, tentarLogin, login, criarUsuario, criarPaciente, criarPacienteComConta, agendar };
}

const idDe = (recurso) => typeof recurso === "object" && recurso !== null ? recurso._id : recurso;

module.exports = {
  baseUrl, contas, fuso, senhaTeste, horarioBrasilia, somarDias, inicioEm, inicioApos,
  cpfFicticio, dadosPaciente, dadosUsuario, dadosMedico, exigirStatus, criarApi, idDe,
};
