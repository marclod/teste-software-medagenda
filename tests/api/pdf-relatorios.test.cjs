const { spawn } = require("node:child_process");
const path = require("node:path");
const supertest = require("supertest");
const {
  criarApi, dadosMedico, exigirStatus, horarioBrasilia, idDe, inicioEm, somarDias,
} = require("../utils/medagenda.cjs");

const { testarFalhaConhecida } = require("./falha-conhecida.cjs");

const api = criarApi(supertest);
const parserPDF = path.join(__dirname, "ler-pdf.cjs");
const moedaBR = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
let admin;

beforeAll(async () => {
  admin = (await api.login("ADMIN")).token;
});

const textoSimples = (texto) => texto.normalize("NFC").replace(/\s+/g, " ").trim();

function lerPDF(bytes) {
  // O parser roda no Node nativo para carregar o PDF.js fora do ambiente do Jest.
  return new Promise((resolve, reject) => {
    const processo = spawn(process.execPath, [parserPDF], {
      stdio: ["pipe", "pipe", "pipe"],
      timeout: 15_000,
      windowsHide: true,
    });
    let texto = "";
    let erros = "";
    processo.stdout.setEncoding("utf8").on("data", (parte) => { texto += parte; });
    processo.stderr.setEncoding("utf8").on("data", (parte) => { erros += parte; });
    processo.once("error", reject);
    processo.stdin.on("error", reject);
    processo.once("close", (codigo) => {
      if (codigo === 0) resolve(textoSimples(texto));
      else reject(new Error(`pdf-parse não leu o documento (código ${codigo}). ${erros.trim()}`));
    });
    processo.stdin.end(bytes);
  });
}

async function baixarTexto(rota, filtro = {}) {
  const resposta = await api.chamar("get", rota, admin).query(filtro).buffer(true)
    .parse((stream, concluir) => {
      const partes = [];
      stream.on("data", (parte) => partes.push(parte));
      stream.once("error", concluir);
      stream.once("end", () => concluir(null, Buffer.concat(partes)));
    });
  expect(resposta.status).toBe(200);
  expect(resposta.headers["content-type"]).toMatch(/^application\/pdf\b/);
  expect(resposta.body.subarray(0, 5).toString("ascii")).toBe("%PDF-");
  return lerPDF(resposta.body);
}

async function consultaRealizadaComDocumentos() {
  const sessao = await api.login("PACIENTE");
  const lista = await api.chamar("get", "/consultas", sessao.token)
    .query({ status: "REALIZADA", ordem: "desc" });
  for (const item of exigirStatus(lista, 200, "Buscar histórico de demonstração")) {
    const detalhe = await api.chamar("get", `/consultas/${item._id}`, sessao.token);
    const consulta = exigirStatus(detalhe, 200, "Ler consulta realizada da conta de demonstração");
    if (consulta.prontuario?.prescricao?.length && consulta.prontuario?.atestadoDias > 0) return consulta;
  }
  throw new Error("O seed precisa conter consulta realizada de Ana com prescrição e atestado.");
}

test.each([
  ["comprovante", "Comprovante de agendamento"],
  ["receita", "Receituário"],
  ["atestado", "Atestado médico"],
])("RF09 / RN14: conteúdo do PDF de %s", async (tipo, titulo) => {
  const consulta = await consultaRealizadaComDocumentos();
  const texto = await baixarTexto(`/consultas/${consulta._id}/${tipo}.pdf`);
  const { dataBR } = horarioBrasilia(consulta.inicio);

  expect(texto).toContain("Clínica MedAgenda");
  expect(texto).toContain(titulo);
  expect(texto).toContain(textoSimples(consulta.paciente.nome));
  expect(texto).toContain(textoSimples(consulta.medico.nome));
  expect(texto).toContain(dataBR);
  if (tipo !== "comprovante") {
    expect(consulta.medico.crm).toMatch(/^CRM\/[A-Z]{2} \d{5}$/);
    expect(texto).toContain(consulta.medico.crm);
  }
  if (tipo === "receita") {
    expect(texto).toContain(textoSimples(consulta.prontuario.prescricao[0].medicamento));
    expect(texto).toContain(textoSimples(consulta.prontuario.prescricao[0].posologia));
  }
  if (tipo === "atestado") {
    expect(texto).toContain(`${consulta.prontuario.atestadoDias} dia(s)`);
  }
});

test("RN14: consulta agendada fornece comprovante e recusa receita e atestado", async () => {
  const medico = await api.criarUsuario(admin, dadosMedico());
  const ficha = await api.criarPaciente(admin);
  const consulta = await api.agendar(admin, ficha, medico, inicioEm());
  const base = `/consultas/${consulta._id}`;
  const comprovante = await baixarTexto(`${base}/comprovante.pdf`);
  expect(comprovante).toContain(ficha.nome);
  for (const tipo of ["receita", "atestado"]) {
    const resposta = await api.chamar("get", `${base}/${tipo}.pdf`, admin);
    expect(resposta.status).toBe(422);
  }
});

test("RN19: comprovante exibe a hora de Brasília e o valor em reais", async () => {
  const dados = dadosMedico();
  const medico = await api.criarUsuario(admin, dados);
  const ficha = await api.criarPaciente(admin);
  const inicio = inicioEm(4, "22:30");
  const consulta = await api.agendar(admin, ficha, medico, inicio);
  const texto = await baixarTexto(`/consultas/${consulta._id}/comprovante.pdf`);
  const { dataBR, hora } = horarioBrasilia(inicio);

  // O texto deve conter a data e hora locais juntas. A vírgula de localização é aceita.
  expect(texto.replace(/,\s*/g, " ")).toContain(`Data da consulta: ${dataBR} ${hora}`);
  expect(texto).toContain(textoSimples(moedaBR.format(dados.valorConsulta)));
});

testarFalhaConhecida(
  "RN16: relatório inclui consultas nos dois dias extremos",
  "DEF-015, issue #23",
  async () => {
    const medico = await api.criarUsuario(admin, dadosMedico());
    const ficha = await api.criarPaciente(admin);
    const a = await api.agendar(admin, ficha, medico, inicioEm(4));
    const b = await api.agendar(admin, ficha, medico, inicioEm(5));
    const filtro = { medicoId: medico._id, inicio: horarioBrasilia(a.inicio).data, fim: horarioBrasilia(b.inicio).data };

    const resposta = await api.chamar("get", "/relatorios/consultas", admin).query(filtro);
    const relatorio = exigirStatus(resposta, 200, "Relatório do período");
    const ids = relatorio.consultas.map(({ _id }) => _id).sort();
    const idsEsperados = [a._id, b._id].sort();
    expect([idsEsperados, [a._id]]).toContainEqual(ids);
    expect(relatorio.total).toBe(ids.length);
    expect(relatorio.porStatus.AGENDADA).toBe(ids.length);
    expect(relatorio.porMedico).toEqual([expect.objectContaining({ medico: medico.nome, total: ids.length })]);
    return { ids, idsEsperados };
  },
  ({ ids, idsEsperados }) => expect(ids).toEqual(idsEsperados),
);

describe("RN16: taxas do relatório de consultas", () => {
  let dados;

  beforeAll(async () => {
    const { usuario } = await api.login("MEDICO");
    const resposta = await api.chamar("get", "/consultas", admin).query({ medicoId: usuario._id });
    const consultas = exigirStatus(resposta, 200, "Listar dados de referência")
      .filter(({ medico }) => idDe(medico) === usuario._id);
    const dias = consultas.map(({ inicio }) => horarioBrasilia(inicio).data).sort();
    expect(dias.length).toBeGreaterThan(0);

    const contar = (status) => consultas.filter((item) => item.status === status).length;
    const faltas = contar("FALTOU");
    const realizadas = contar("REALIZADA");
    expect(faltas).toBeGreaterThan(0);
    expect(realizadas).toBeGreaterThan(0);
    expect(consultas.length).toBeGreaterThan(faltas + realizadas);

    const filtro = { medicoId: usuario._id, inicio: dias[0], fim: somarDias(dias.at(-1), 1) };
    const retorno = await api.chamar("get", "/relatorios/consultas", admin).query(filtro);
    dados = {
      relatorio: exigirStatus(retorno, 200, "Calcular taxas do relatório"),
      totalConsultas: consultas.length,
      taxaCancelamentoEsperada: contar("CANCELADA") / consultas.length,
      taxaFaltasEsperada: faltas / (realizadas + faltas),
      taxaFaltasComTotal: faltas / consultas.length,
    };
  });

  test("confere o total, a taxa de cancelamento e a taxa de faltas retornada", () => {
    const { relatorio, totalConsultas, taxaCancelamentoEsperada, taxaFaltasEsperada, taxaFaltasComTotal } = dados;
    expect(relatorio.total).toBe(totalConsultas);
    expect(relatorio.taxaCancelamento).toBeCloseTo(taxaCancelamentoEsperada, 6);
    expect([taxaFaltasEsperada, taxaFaltasComTotal])
      .toContainEqual(expect.closeTo(relatorio.taxaFaltas, 6));
  });

  test.failing("divide faltas por realizadas mais faltas (DEF-016, issue #24)", () => {
    expect(dados.relatorio.taxaFaltas).toBeCloseTo(dados.taxaFaltasEsperada, 6);
  });
});

const financeiroSemAtendimento = { receita: 0, atendimentos: 0, ticketMedio: 0 };

testarFalhaConhecida(
  "RN17: consulta agendada não entra na receita ou nos atendimentos",
  "DEF-017, issue #25",
  async () => {
    const dados = dadosMedico();
    const medico = await api.criarUsuario(admin, dados);
    const ficha = await api.criarPaciente(admin);
    const consulta = await api.agendar(admin, ficha, medico, inicioEm());
    const inicio = horarioBrasilia(consulta.inicio).data;
    const resposta = await api.chamar("get", "/relatorios/financeiro", admin)
      .query({ medicoId: medico._id, inicio, fim: somarDias(inicio, 1) });

    const relatorio = exigirStatus(resposta, 200, "Relatório financeiro de consulta agendada");
    const { receita, atendimentos, ticketMedio } = relatorio;
    const totais = { receita, atendimentos, ticketMedio };
    const inclusaoIndevida = { receita: dados.valorConsulta, atendimentos: 1, ticketMedio: dados.valorConsulta };
    expect([financeiroSemAtendimento, inclusaoIndevida]).toContainEqual(totais);
    return totais;
  },
  (totais) => expect(totais).toEqual(financeiroSemAtendimento),
);

test("RN17: PDF financeiro apresenta os mesmos números da consulta JSON", async () => {
  const fim = horarioBrasilia().data;
  const filtro = { inicio: somarDias(fim, -14), fim };
  const resposta = await api.chamar("get", "/relatorios/financeiro", admin).query(filtro);
  const dados = exigirStatus(resposta, 200, "Consultar números do financeiro");
  expect(dados.atendimentos).toBeGreaterThan(0);
  const texto = await baixarTexto("/relatorios/financeiro.pdf", filtro);

  expect(texto).toContain("Relatório financeiro");
  expect(texto).toContain(`Receita total: ${textoSimples(moedaBR.format(dados.receita))}`);
  expect(texto).toContain(`Atendimentos: ${dados.atendimentos}`);
  expect(texto).toContain(`Ticket médio: ${textoSimples(moedaBR.format(dados.ticketMedio))}`);
});

test("RN16: PDF de consultas apresenta período e totais da consulta JSON", async () => {
  const fim = horarioBrasilia().data;
  const inicio = somarDias(fim, -14);
  const filtro = { inicio, fim };
  const resposta = await api.chamar("get", "/relatorios/consultas", admin).query(filtro);
  const relatorio = exigirStatus(resposta, 200, "Consultar números de atendimentos");
  expect(relatorio.total).toBeGreaterThan(0);
  const texto = await baixarTexto("/relatorios/consultas.pdf", filtro);
  const dataBR = (data) => data.split("-").reverse().join("/");
  const taxa = (valor) => `${(valor * 100).toFixed(1).replace(".", ",")}%`;

  expect(texto).toContain("Relatório de consultas");
  expect(texto).toContain(`${dataBR(inicio)} a ${dataBR(fim)}`);
  expect(texto).toMatch(new RegExp(`\\b${relatorio.total}\\b`));
  expect(texto).toContain(taxa(relatorio.taxaFaltas));
  expect(texto).toContain(taxa(relatorio.taxaCancelamento));
});

test("RN17: período acima de um ano é rejeitado", async () => {
  const fim = horarioBrasilia().data;
  const resposta = await api.chamar("get", "/relatorios/financeiro", admin).query({ inicio: somarDias(fim, -367), fim });
  expect(resposta.status).toBe(400);
});
