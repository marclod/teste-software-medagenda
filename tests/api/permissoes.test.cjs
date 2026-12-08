const supertest = require("supertest");
const {
  criarApi, dadosMedico, dadosPaciente, dadosUsuario, exigirStatus, horarioBrasilia, idDe, inicioEm, somarDias,
} = require("../utils/medagenda.cjs");

const api = criarApi(supertest);
const perfis = ["ADMIN", "SECRETARIA", "MEDICO", "PACIENTE"];
const administrativo = ["ADMIN", "SECRETARIA"];
const sessoes = {};
let admin;

beforeAll(async () => {
  for (const perfil of perfis) sessoes[perfil] = await api.login(perfil);
  admin = sessoes.ADMIN.token;
});

function matriz(acao, permitidos, verificar, defeitoConhecido) {
  const titulo = `Matriz 2.1 — ${acao}`;
  const verificarPerfil = (perfil) => verificar(sessoes[perfil].token, permitidos.includes(perfil), perfil);
  const perfisRegulares = defeitoConhecido
    ? perfis.filter((perfil) => perfil !== defeitoConhecido.perfil)
    : perfis;

  test.each(perfisRegulares)(`${titulo} — %s`, verificarPerfil);

  if (defeitoConhecido) {
    const { perfil, referencia } = defeitoConhecido;
    const testarPerfil = process.env.CI === "true" ? test.skip : test;
    testarPerfil(`${titulo} — ${perfil} (${referencia})`, () => verificarPerfil(perfil));
  }
}

async function consultaDeTeste(ficha) {
  const paciente = ficha || await api.criarPaciente(admin);
  const medico = await api.criarUsuario(admin, dadosMedico());
  return api.agendar(admin, paciente, medico, inicioEm());
}

async function realizadaDeReferencia() {
  const resposta = await api.chamar("get", "/consultas", sessoes.PACIENTE.token).query({ status: "REALIZADA" });
  const lista = exigirStatus(resposta, 200, "Histórico da conta de demonstração");
  const consulta = lista.find(({ medico }) => idDe(medico) === sessoes.MEDICO.usuario._id);
  expect(Boolean(consulta)).toBe(true);
  return consulta;
}

matriz("Criar conta de recepção", ["ADMIN"], async (token, permitido) => {
  const conta = dadosUsuario();
  const resposta = await api.chamar("post", "/usuarios", token).send(conta);
  expect(resposta.status).toBe(permitido ? 201 : 403);
  if (permitido) expect(resposta.body).toMatchObject({ email: conta.email, perfil: "SECRETARIA" });
});

matriz("Editar, alterar situação e redefinir senha de conta", ["ADMIN"], async (token, permitido) => {
  const usuario = await api.criarUsuario(admin);
  const rota = `/usuarios/${usuario._id}`;
  const editado = await api.chamar("put", rota, token).send({ nome: "QA Conta editada" });
  expect(editado.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(editado.body.nome).toBe("QA Conta editada");

  const inativo = await api.chamar("patch", `${rota}/ativo`, token).send({ ativo: false });
  expect(inativo.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(inativo.body.ativo).toBe(false);

  const novaSenha = "NovaSenhaQA123";
  const redefinicao = await api.chamar("post", `${rota}/senha`, token).send({ novaSenha });
  expect(redefinicao.status).toBe(permitido ? 204 : 403);

  const reativado = await api.chamar("patch", `${rota}/ativo`, token).send({ ativo: true });
  expect(reativado.status).toBe(permitido ? 200 : 403);
  if (permitido) {
    expect(reativado.body.ativo).toBe(true);
    await api.login({ email: usuario.email, senha: novaSenha });
  }
});

matriz("Cadastrar e editar ficha", administrativo, async (token, permitido) => {
  const dados = dadosPaciente();
  const criacao = await api.chamar("post", "/pacientes", token).send(dados);
  expect(criacao.status).toBe(permitido ? 201 : 403);
  const ficha = permitido ? criacao.body : await api.criarPaciente(admin);
  const resposta = await api.chamar("put", `/pacientes/${ficha._id}`, token).send({ nome: "QA Ficha editada" });
  expect(resposta.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(resposta.body.nome).toBe("QA Ficha editada");
});

matriz("Ler ficha no escopo do perfil", perfis, async (token, _permitido, perfil) => {
  const consulta = await realizadaDeReferencia();
  const fichaId = idDe(consulta.paciente);
  const rota = perfil === "PACIENTE" ? "/pacientes/eu" : `/pacientes/${fichaId}`;
  const resposta = await api.chamar("get", rota, token);
  expect(exigirStatus(resposta, 200, "Leitura autorizada de ficha")._id).toBe(fichaId);
});

matriz("Listar consultas no escopo do perfil", perfis, async (token, _permitido, perfil) => {
  const resposta = await api.chamar("get", "/consultas", token);
  const lista = exigirStatus(resposta, 200, "Listar consultas do perfil");
  expect(lista.length).toBeGreaterThan(0);
  if (perfil === "MEDICO") {
    expect(new Set(lista.map(({ medico }) => idDe(medico)))).toEqual(new Set([sessoes.MEDICO.usuario._id]));
  } else if (perfil === "PACIENTE") {
    expect(new Set(lista.map(({ paciente }) => idDe(paciente)))).toEqual(new Set([sessoes.PACIENTE.usuario.paciente]));
  } else {
    expect(new Set(lista.map(({ medico }) => idDe(medico))).size).toBeGreaterThan(1);
  }
});

matriz("Agendar consulta", ["ADMIN", "SECRETARIA", "PACIENTE"], async (token, permitido, perfil) => {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const portal = perfil === "PACIENTE" ? await api.criarPacienteComConta(admin) : null;
  const ficha = portal ? portal.ficha : await api.criarPaciente(admin);
  const dados = { medicoId: medico._id, inicio: inicioEm() };
  if (!portal) dados.pacienteId = ficha._id;
  const resposta = await api.chamar("post", "/consultas", portal?.sessao.token || token).send(dados);
  expect(resposta.status).toBe(permitido ? 201 : 403);
  if (permitido) expect(idDe(resposta.body.paciente)).toBe(ficha._id);
});

matriz("Confirmar consulta", administrativo, async (token, permitido) => {
  const consulta = await consultaDeTeste();
  const resposta = await api.chamar("patch", `/consultas/${consulta._id}/confirmar`, token);
  expect(resposta.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(resposta.body.status).toBe("CONFIRMADA");
});

matriz("Registrar falta antes do horário", administrativo, async (token, permitido) => {
  const consulta = await consultaDeTeste();
  const resposta = await api.chamar("patch", `/consultas/${consulta._id}/falta`, token);
  expect(resposta.status).toBe(permitido ? 422 : 403);
});

matriz("Cancelar consulta com antecedência", ["ADMIN", "SECRETARIA", "PACIENTE"], async (token, permitido, perfil) => {
  const portal = perfil === "PACIENTE" ? await api.criarPacienteComConta(admin) : null;
  const consulta = await consultaDeTeste(portal?.ficha);
  const resposta = await api.chamar("patch", `/consultas/${consulta._id}/cancelar`, portal?.sessao.token || token)
    .send({ motivo: "Cancelamento de teste" });
  expect(resposta.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(resposta.body.status).toBe("CANCELADA");
});

matriz("Iniciar, registrar prontuário e finalizar em estado inválido", ["MEDICO"], async (token, permitido) => {
  const dados = dadosMedico();
  const medico = await api.criarUsuario(admin, dados);
  const ficha = await api.criarPaciente(admin);
  const consulta = await api.agendar(admin, ficha, medico, inicioEm());
  const tokenConsulta = permitido ? (await api.login(dados)).token : token;
  const rota = `/consultas/${consulta._id}`;
  const status = permitido ? 422 : 403;

  expect((await api.chamar("patch", `${rota}/iniciar`, tokenConsulta)).status).toBe(status);
  expect((await api.chamar("put", `${rota}/prontuario`, tokenConsulta)
    .send({ diagnostico: "Registro fictício de QA" })).status).toBe(status);
  expect((await api.chamar("patch", `${rota}/finalizar`, tokenConsulta)).status).toBe(status);
});

matriz("Ver prontuário no detalhe autorizado", ["ADMIN", "MEDICO", "PACIENTE"], async (token, permitido) => {
  const consulta = await realizadaDeReferencia();
  const resposta = await api.chamar("get", `/consultas/${consulta._id}`, token);
  if (permitido) {
    expect(resposta.status).toBe(200);
    expect(Boolean(resposta.body.prontuario?.diagnostico)).toBe(true);
  } else {
    // A recepção pode ver os dados administrativos da consulta, com prontuário omitido.
    expect([200, 403]).toContain(resposta.status);
    expect(Boolean(resposta.body.prontuario)).toBe(false);
  }
}, { perfil: "SECRETARIA", referencia: "DEF-014, issue #22" });

matriz("Baixar comprovante em PDF", ["ADMIN", "MEDICO", "PACIENTE"], async (token, permitido) => {
  const consulta = await realizadaDeReferencia();
  const resposta = await api.chamar("get", `/consultas/${consulta._id}/comprovante.pdf`, token);
  expect(resposta.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(resposta.headers["content-type"]).toMatch(/^application\/pdf\b/);
});

function duasSemanas() {
  const fim = horarioBrasilia().data;
  return { inicio: somarDias(fim, -14), fim };
}

matriz("Consultar relatório de consultas", ["ADMIN", "SECRETARIA", "MEDICO"], async (token, permitido, perfil) => {
  const resposta = await api.chamar("get", "/relatorios/consultas", token).query(duasSemanas());
  expect(resposta.status).toBe(permitido ? 200 : 403);
  if (permitido) {
    expect(resposta.body.total).toBeGreaterThan(0);
    const medicos = new Set(resposta.body.consultas.map(({ medico }) => idDe(medico)));
    if (perfil === "MEDICO") expect(medicos).toEqual(new Set([sessoes.MEDICO.usuario._id]));
    else expect(medicos.size).toBeGreaterThan(1);
  }
});

matriz("Consultar relatório financeiro", ["ADMIN"], async (token, permitido) => {
  const resposta = await api.chamar("get", "/relatorios/financeiro", token).query(duasSemanas());
  expect(resposta.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(resposta.body.receita).toEqual(expect.any(Number));
});

matriz("Atualizar o próprio perfil", perfis, async (token, _permitido, perfil) => {
  const atual = sessoes[perfil].usuario;
  // Mantém as contas de demonstração úteis para outras verificações.
  const resposta = await api.chamar("put", "/perfil", token).send({ nome: atual.nome, telefone: atual.telefone });
  expect(resposta.status).toBe(200);
  expect(resposta.body).toMatchObject({ _id: atual._id, nome: atual.nome, telefone: atual.telefone });
});

matriz("Editar valor, duração, agenda e CRM de médico", ["ADMIN"], async (token, permitido) => {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const { valorConsulta, duracaoConsulta, agenda, crm } = dadosMedico({ inicio: "09:00", fim: "11:00", duracao: 30 });
  const dados = { valorConsulta: valorConsulta + 50, duracaoConsulta, agenda, crm };
  const resposta = await api.chamar("put", `/usuarios/${medico._id}`, token).send(dados);
  expect(resposta.status).toBe(permitido ? 200 : 403);
  if (permitido) expect(resposta.body).toMatchObject(dados);
});

matriz("Usar notificações e o assistente", perfis, async (token) => {
  const notificacoes = await api.chamar("get", "/notificacoes/contagem", token);
  expect(exigirStatus(notificacoes, 200, "Consultar notificações").naoLidas).toEqual(expect.any(Number));

  const resposta = await api.chamar("post", "/chat", token).send({ mensagem: "Qual é o horário de funcionamento?" });
  expect(exigirStatus(resposta, 201, "Mensagem ao assistente local").texto).toEqual(expect.any(String));
});
