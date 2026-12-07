const { request } = require("@playwright/test");

const API_URL = process.env.API_URL || "http://localhost:3000/api";

async function novaSessao(conta) {
  const ctx = await request.newContext({ baseURL: API_URL + "/" });
  const resp = await ctx.post("auth/login", { data: { email: conta.email, senha: conta.senha } });
  if (!resp.ok()) throw new Error(`login falhou para ${conta.email}: ${resp.status()}`);
  const { token } = await resp.json();
  await ctx.dispose();
  return request.newContext({ baseURL: API_URL + "/", extraHTTPHeaders: { Authorization: `Bearer ${token}` } });
}

async function zerarNotificacoes(ctx) {
  for (let i = 0; i < 50; i++) {
    const { naoLidas } = await (await ctx.get("notificacoes/contagem")).json();
    if (naoLidas === 0) return;
    await ctx.patch("notificacoes/lidas");
  }
  throw new Error("nao conseguiu zerar as notificacoes");
}

module.exports = { novaSessao, zerarNotificacoes };
