const { PDFParse } = require("pdf-parse");

async function main() {
  const partes = [];
  for await (const parte of process.stdin) partes.push(parte);
  const parser = new PDFParse({ data: Buffer.concat(partes) });
  try {
    const { text } = await parser.getText();
    process.stdout.write(text);
  } finally {
    await parser.destroy();
  }
}

main().catch((erro) => {
  console.error(erro.message);
  process.exitCode = 1;
});
