const { request } = require("@playwright/test");
const { hojeISO } = require("./datas");

const API_URL = process.env.API_URL || "http://localhost:3000/api";

async function novaSessao(conta) {
  const ctx = await request.newContext({ baseURL: API_URL + "/" });
  const resp = await ctx.post("auth/login", { data: { email: conta.email, senha: conta.senha } });
  if (!resp.ok()) throw new Error(`login falhou para ${conta.email}: ${resp.status()}`);
  const { token } = await resp.json();
  await ctx.dispose();
  return request.newContext({ baseURL: API_URL + "/", extraHTTPHeaders: { Authorization: `Bearer ${token}` } });
}

function gerarCpf() {
  const n = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));
  const dv = base => {
    const soma = base.reduce((acc, x, i) => acc + x * (base.length + 1 - i), 0);
    const r = (soma * 10) % 11;
    return r === 10 ? 0 : r;
  };
  n.push(dv(n));
  n.push(dv(n));
  return n.join("");
}

async function criarPaciente(ctx, nome) {
  const resp = await ctx.post("pacientes", {
    data: {
      nome,
      cpf: gerarCpf(),
      dataNascimento: "1990-05-10",
      telefone: "(83) 99876-5432",
      convenio: "Particular",
    },
  });
  if (resp.status() !== 201) throw new Error(`nao criou paciente: ${resp.status()} ${await resp.text()}`);
  return resp.json();
}

async function consultaConfirmadaDeHoje(ctxMedico) {
  const resp = await ctxMedico.get(`consultas?data=${hojeISO()}&status=CONFIRMADA`);
  const lista = await resp.json();
  return lista.find(c => new Date(c.inicio) > new Date()) || null;
}

module.exports = { novaSessao, gerarCpf, criarPaciente, consultaConfirmadaDeHoje };