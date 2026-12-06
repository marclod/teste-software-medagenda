const supertest = require("supertest");
const { criarApi } = require("../utils/medagenda.cjs");
const api = criarApi(supertest);

test("Entrada da rodada: API sobe e responde com saúde ok", async () => {
  const resposta = await api.chamar("get", "/saude");
  expect(resposta.status).toBe(200);
  expect(resposta.body.status).toBe("ok");
});

test("RF01 / RNF02: conta ativa do seed entra e o retorno não contém senha nem hash", async () => {
  const sessao = await api.login("ADMIN");
  expect(sessao.usuario.ativo).toBe(true);
  expect(Object.hasOwn(sessao.usuario, "senha") || Object.hasOwn(sessao.usuario, "senhaHash")).toBe(false);
});
