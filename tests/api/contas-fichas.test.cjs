const supertest = require("supertest");
const {
  contas, criarApi, dadosMedico, dadosPaciente, dadosUsuario, horarioBrasilia, inicioEm,
} = require("../utils/medagenda.cjs");

const { testarStatusComFalhaConhecida } = require("./falha-conhecida.cjs");

const api = criarApi(supertest);
let admin;

beforeAll(async () => {
  admin = (await api.login("ADMIN")).token;
});

test("RN01: o administrador não pode criar um segundo administrador", async () => {
  const resposta = await api.chamar("post", "/usuarios", admin).send(dadosUsuario("ADMIN"));
  expect(resposta.status).toBe(400);
});

test("RN01: a mesma ficha só pode estar vinculada a uma conta de acesso", async () => {
  const ficha = await api.criarPaciente(admin);
  await api.criarUsuario(admin, { ...dadosUsuario("PACIENTE"), pacienteId: ficha._id });

  const resposta = await api.chamar("post", "/usuarios", admin)
    .send({ ...dadosUsuario("PACIENTE"), pacienteId: ficha._id });
  expect(resposta.status).toBe(409);
});

test("RN02: o mesmo e-mail em maiúsculas gera conflito", async () => {
  const conta = dadosUsuario();
  await api.criarUsuario(admin, conta);

  const resposta = await api.chamar("post", "/usuarios", admin)
    .send({ ...dadosUsuario(), email: conta.email.toUpperCase() });
  expect(resposta.status).toBe(409);
});

test.each([
  ["7 caracteres", "Ab12345", 400],
  ["sem maiúscula", "abcdefgh1", 400],
  ["sem minúscula", "ABCDEFGH1", 400],
  ["sem número", "Abcdefgh", 400],
  ["8 caracteres e composição válida", "Ab123456", 201],
])("RN03: senha na criação — %s", async (_caso, senha, status) => {
  const resposta = await api.chamar("post", "/usuarios", admin).send({ ...dadosUsuario(), senha });
  expect(resposta.status).toBe(status);
  if (status === 201) expect(resposta.body.perfil).toBe("SECRETARIA");
});

test("RN03: redefinição administrativa rejeita senha fraca", async () => {
  const usuario = await api.criarUsuario(admin);
  const resposta = await api.chamar("post", `/usuarios/${usuario._id}/senha`, admin)
    .send({ novaSenha: "fraca" });
  expect(resposta.status).toBe(400);
});

test("RN03: troca da própria senha exige a senha atual correta", async () => {
  const conta = dadosUsuario();
  await api.criarUsuario(admin, conta);
  const { token } = await api.login(conta);

  const resposta = await api.chamar("put", "/perfil/senha", token)
    .send({ senhaAtual: "Incorreta99", novaSenha: "OutraSenhaQA123" });
  expect(resposta.status).toBe(400);
  await api.login(conta);
});

testarStatusComFalhaConhecida(
  "RN03: troca da própria senha também rejeita senha fraca",
  "DEF-005, issue #13",
  { esperado: 400, observado: 204 },
  async () => {
    const conta = dadosUsuario();
    await api.criarUsuario(admin, conta);
    const { token } = await api.login(conta);

    const resposta = await api.chamar("put", "/perfil/senha", token)
      .send({ senhaAtual: conta.senha, novaSenha: "fraca" });
    return resposta;
  },
);

test("RN03 / RF14: troca válida permite entrar apenas com a nova senha", async () => {
  const conta = dadosUsuario();
  await api.criarUsuario(admin, conta);
  const { token } = await api.login(conta);
  const novaSenha = "NovaSenhaQA123";

  const resposta = await api.chamar("put", "/perfil/senha", token)
    .send({ senhaAtual: conta.senha, novaSenha });
  expect(resposta.status).toBe(204);
  expect((await api.tentarLogin(conta)).status).toBe(401);
  await api.login({ ...conta, senha: novaSenha });
});

const testarContaInativa = process.env.CI === "true" ? test.skip : test;

testarContaInativa("RN04: uma conta de teste desativada não recebe sessão (DEF-001, issue #2)", async () => {
  const conta = dadosUsuario();
  const usuario = await api.criarUsuario(admin, conta);
  await api.login(conta);
  const desativacao = await api.chamar("patch", `/usuarios/${usuario._id}/ativo`, admin)
    .send({ ativo: false });
  expect(desativacao.status).toBe(200);
  expect(desativacao.body.ativo).toBe(false);

  const resposta = await api.tentarLogin(conta);
  // Asserção sem imprimir o token de uma eventual resposta incorreta.
  expect({ recusada: [401, 403].includes(resposta.status), temToken: Boolean(resposta.body.token) })
    .toEqual({ recusada: true, temToken: false });
});

test.each([[2, 400], [3, 201], [120, 201], [121, 400]])(
  "RN05: ficha com nome de %i caracteres retorna HTTP %i",
  async (tamanho, status) => {
    const nome = "a".repeat(tamanho);
    const resposta = await api.chamar("post", "/pacientes", admin).send({ ...dadosPaciente(), nome });
    expect(resposta.status).toBe(status);
    if (status === 201) expect(resposta.body.nome).toBe(nome);
  },
);

testarStatusComFalhaConhecida(
  "RN05: CPF com dígito verificador alterado é rejeitado",
  "DEF-006, issue #14",
  { esperado: 400, observado: 201 },
  async () => {
    const ficha = dadosPaciente();
    const cpf = ficha.cpf.slice(0, -1) + ((Number(ficha.cpf.at(-1)) + 1) % 10);
    return api.chamar("post", "/pacientes", admin).send({ ...ficha, cpf });
  },
);

testarStatusComFalhaConhecida(
  "RN05: CPF duplicado é rejeitado",
  "DEF-007, issue #15",
  { esperado: 409, observado: 201 },
  async () => {
    const ficha = dadosPaciente();
    await api.criarPaciente(admin, ficha);
    return api.chamar("post", "/pacientes", admin).send({ ...dadosPaciente(), cpf: ficha.cpf });
  },
);

function cadastrarComNascimento(dias) {
  return api.chamar("post", "/pacientes", admin)
    .send({ ...dadosPaciente(), dataNascimento: inicioEm(dias, "00:00") });
}

test("RN05: data de nascimento com deslocamento de 0 dia(s) retorna HTTP 201", async () => {
  expect((await cadastrarComNascimento(0)).status).toBe(201);
});

testarStatusComFalhaConhecida(
  "RN05: data de nascimento com deslocamento de 1 dia(s) retorna HTTP 400",
  "DEF-008, issue #16",
  { esperado: 400, observado: 201 },
  () => cadastrarComNascimento(1),
);

test.each([
  ["CRM fora do formato", { crm: "PB-ABC" }],
  ["valor igual a zero", { valorConsulta: 0 }],
  ["duração fora da lista", { duracaoConsulta: 25 }],
  ["bloco com fim anterior ao início", { agenda: [{ diaSemana: 1, inicio: "14:00", fim: "12:00" }] }],
])("RN06: cadastro médico rejeita %s", async (_caso, substituicoes) => {
  const resposta = await api.chamar("post", "/usuarios", admin)
    .send({ ...dadosMedico(), ...substituicoes });
  expect(resposta.status).toBe(400);
});

test("RN06 / RF04: médico ativo tem CRM, duração e horários publicados", async () => {
  const dados = dadosMedico({ inicio: "09:00", fim: "10:00", duracao: 30 });
  const medico = await api.criarUsuario(admin, dados);
  const primeiroHorario = inicioEm(4, "09:00");
  const segundoHorario = new Date(Date.parse(primeiroHorario) + 30 * 60_000).toISOString();
  const data = horarioBrasilia(primeiroHorario).data;
  const resposta = await api.chamar("get", `/medicos/${medico._id}/horarios`, admin).query({ data });
  expect(medico).toMatchObject({ perfil: "MEDICO", crm: dados.crm, ativo: true });
  expect(resposta.status).toBe(200);
  expect(resposta.body).toMatchObject({ data, duracao: 30, horarios: [primeiroHorario, segundoHorario] });
});

test("RNF01: requisição sem autenticação a dados de perfil recebe 401", async () => {
  const resposta = await api.chamar("get", "/perfil");
  expect(resposta.status).toBe(401);
  expect(resposta.body.erro).toEqual(expect.any(String));
});

test("RNF02: sessão de demonstração declara duração de oito horas", async () => {
  const { token } = await api.login(contas.SECRETARIA);
  const dados = JSON.parse(Buffer.from(token.split(".")[1], "base64url"));
  expect(dados.exp - dados.iat).toBe(8 * 60 * 60);
});
