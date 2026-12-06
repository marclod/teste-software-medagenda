const { setTimeout: esperar } = require("node:timers/promises");
const { baseUrl } = require("./medagenda.cjs");

async function main() {
  const limite = Date.now() + 120_000;
  let ultimaResposta = "sem resposta";

  while (Date.now() < limite) {
    try {
      const resposta = await fetch(`${baseUrl}/api/saude`, { signal: AbortSignal.timeout(2_000) });
      ultimaResposta = `HTTP ${resposta.status}`;
      if (resposta.ok && (await resposta.json()).status === "ok") {
        console.log("MedAgenda respondeu HTTP 200 com status ok.");
        return;
      }
    } catch (erro) {
      ultimaResposta = erro.cause?.code || erro.message;
    }
    await esperar(2_000);
  }

  throw new Error(`A API não ficou pronta em 120 segundos. Última resposta: ${ultimaResposta}.`);
}

main().catch((erro) => {
  console.error(erro.message);
  process.exitCode = 1;
});
