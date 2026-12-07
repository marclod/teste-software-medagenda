# CT-048 · Navegadores e tamanhos de tela

| Campo | Registro |
|---|---|
| ID | CT-048 |
| Requisito | RNF05 |
| Título | Fluxos E2E funcionando no Chrome e no Firefox, em 1280 px e 390 px |
| Técnica | Partição de equivalência (navegador × largura) |
| Pré-condições | Suíte `tests/e2e` com os 4 projetos do `playwright.config.js`: `chromium-1280`, `firefox-1280`, `chromium-390` e `firefox-390`. |
| Passos / entrada | Rodar `npm test` em `tests/e2e` (ou a suíte `e2e` no CI), que executa CT-051 a CT-056 nos 4 projetos. |
| Resultado esperado | Todos os testes passam nos 4 projetos. |
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI] |
