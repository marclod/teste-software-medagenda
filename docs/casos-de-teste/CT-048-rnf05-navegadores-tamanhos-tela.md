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
| Resultado obtido | Rodada oficial em 07/12/2026 às 23:02 (`npx playwright test` em `tests/e2e`): 44 testes nos 4 projetos (chromium-1280, firefox-1280, chromium-390, firefox-390), 40 passaram e 4 foram pulados (CT-053, sem horário livre no fim do dia). O CT-053 foi executado em 08/12/2026 às 00:36 e passou nos 4 projetos. Resultado: CT-051 a CT-056 passaram no Chrome e no Firefox, em 1280 px e 390 px ✔. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png), [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml), [ct-053-medico-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-053-medico-rodada.png) e [junit-e2e-ct053.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e-ct053.xml) |
