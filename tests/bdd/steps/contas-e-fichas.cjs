const assert = require("node:assert/strict");
const { Before, Given, When, Then, setDefaultTimeout } = require("@cucumber/cucumber");
const supertest = require("supertest");
const { criarApi, dadosPaciente, dadosUsuario, exigirStatus } = require("../../utils/medagenda.cjs");

const api = criarApi(supertest);
setDefaultTimeout(45_000);

Before({ tags: "@defeito and @DEF-001 and @issue-2" }, function () {
  if (process.env.CI === "true") return "skipped";
});

Before(async function () {
  this.admin = (await api.login("ADMIN")).token;
});

Given("uma conta de teste cadastrada", async function () {
  this.conta = dadosUsuario();
  await api.criarUsuario(this.admin, this.conta);
});

Given("uma conta de teste desativada pelo administrador", async function () {
  this.conta = dadosUsuario();
  const usuario = await api.criarUsuario(this.admin, this.conta);
  await api.login(this.conta);

  const resposta = await api.chamar("patch", `/usuarios/${usuario._id}/ativo`, this.admin)
    .send({ ativo: false });
  const desativada = exigirStatus(resposta, 200, "Desativar a conta de teste");
  assert.equal(desativada.ativo, false, "A conta de teste deve estar inativa");
});

When("cadastro outra conta com o mesmo e-mail em maiúsculas", async function () {
  const conta = { ...dadosUsuario(), email: this.conta.email.toUpperCase() };
  this.resposta = await api.chamar("post", "/usuarios", this.admin).send(conta);
});

When("tento entrar com a conta desativada", async function () {
  this.resposta = await api.tentarLogin(this.conta);
});

When("cadastro uma ficha de paciente com nome de {int} caracteres", async function (tamanho) {
  this.nomeFicha = "a".repeat(tamanho);
  this.resposta = await api.chamar("post", "/pacientes", this.admin)
    .send({ ...dadosPaciente(), nome: this.nomeFicha });
});

Then("o cadastro retorna HTTP {int}", function (status) {
  assert.equal(this.resposta.status, status);
  if (status === 201 && this.nomeFicha) assert.equal(this.resposta.body.nome, this.nomeFicha);
});

Then("o login é recusado e nenhum token é emitido", function () {
  assert.ok([401, 403].includes(this.resposta.status), `Acesso deveria ser recusado. HTTP ${this.resposta.status}`);
  assert.equal(Boolean(this.resposta.body.token), false, "Conta inativa recebeu token");
});
