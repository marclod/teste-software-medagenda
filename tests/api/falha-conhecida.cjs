function testarFalhaConhecida(titulo, referencia, preparar, verificar) {
  describe(titulo, () => {
    let resultado;

    beforeAll(async () => {
      resultado = await preparar();
    });

    test.failing(`atende à especificação (${referencia})`, () => verificar(resultado));
  });
}

function testarStatusComFalhaConhecida(titulo, referencia, { esperado, observado }, executar) {
  testarFalhaConhecida(
    titulo,
    referencia,
    async () => {
      const { status } = await executar();
      expect([esperado, observado]).toContain(status);
      return status;
    },
    (status) => expect(status).toBe(esperado),
  );
}

module.exports = { testarFalhaConhecida, testarStatusComFalhaConhecida };
