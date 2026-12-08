const supertest = require("supertest");
const { criarApi, dadosMedico, exigirStatus, horarioBrasilia, inicioEm } = require("../utils/medagenda.cjs");

const { testarFalhaConhecida } = require("./falha-conhecida.cjs");

const api = criarApi(supertest);
let admin;

beforeAll(async () => {
  admin = (await api.login("ADMIN")).token;
});

testarFalhaConhecida(
  "RN15: marcar todas como lidas zera uma caixa com mais de dez notificações",
  "DEF-029, issue #40",
  async () => {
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
    const { naoLidas } = exigirStatus(depois, 200, "Contagem após marcar todas");
    expect([0, 2]).toContain(naoLidas);
    return naoLidas;
  },
  (naoLidas) => expect(naoLidas).toBe(0),
);

async function consultarAssistente(mensagem, contexto) {
  const { sessao } = await api.criarPacienteComConta(admin);
  const resposta = await api.chamar("post", "/chat", sessao.token).send({ mensagem });
  return exigirStatus(resposta, 201, contexto).texto;
}

function conferirOrientacaoDeUrgencia(texto) {
  expect(texto).toMatch(/SAMU/i);
  expect(texto).toMatch(/\b192\b/);
}

test("RN18: o assistente local orienta SAMU 192 em mensagem de urgência «dor no peito»", async () => {
  conferirOrientacaoDeUrgencia(await consultarAssistente("dor no peito", "Resposta do assistente local"));
});

const respostaGenericaDeUrgencia = /^Não entendi\. Posso ajudar com:/;

for (const mensagem of ["DOR NO PEITO", "CONVULSÃO", "CONVULSAO"]) {
  testarFalhaConhecida(
    `RN18: o assistente local orienta SAMU 192 em mensagem de urgência «${mensagem}»`,
    "DEF-003, issue #10",
    async () => {
      const texto = await consultarAssistente(mensagem, "Resposta do assistente local");
      expect(typeof texto).toBe("string");
      const orientou = /SAMU/i.test(texto) && /\b192\b/.test(texto);
      if (!orientou) expect(texto).toMatch(respostaGenericaDeUrgencia);
      return texto;
    },
    conferirOrientacaoDeUrgencia,
  );
}

function formatarHorario(consulta) {
  const { dataBR, hora } = horarioBrasilia(consulta.inicio);
  return `${dataBR} ${hora}`;
}

testarFalhaConhecida(
  "RN18: a próxima consulta é a mais próxima no tempo",
  "DEF-030, issue #41",
  async () => {
    const { ficha, sessao } = await api.criarPacienteComConta(admin);
    const medico = await api.criarUsuario(admin, dadosMedico());
    const proxima = await api.agendar(admin, ficha, medico, inicioEm(4));
    const distante = await api.agendar(admin, ficha, medico, inicioEm(7));

    const resposta = await api.chamar("post", "/chat", sessao.token).send({ mensagem: "Qual é a minha próxima consulta?" });
    const { texto } = exigirStatus(resposta, 201, "Próxima consulta no assistente");
    const horarioEsperado = formatarHorario(proxima);
    const horarioObservado = formatarHorario(distante);
    const textoNormalizado = texto.replace(/,\s*/g, " ");
    expect(textoNormalizado.startsWith("Sua próxima consulta é em ")).toBe(true);
    expect([horarioEsperado, horarioObservado].some((horario) => textoNormalizado.includes(horario))).toBe(true);
    return { textoNormalizado, horarioEsperado };
  },
  ({ textoNormalizado, horarioEsperado }) => expect(textoNormalizado).toContain(horarioEsperado),
);
