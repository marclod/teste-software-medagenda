# CT-055 · E2E 5: exportação de relatório

| Campo | Registro |
|---|---|
| ID | CT-055 |
| Requisito | RF15 (RN16, RN17) |
| Título | Exportar em PDF o relatório de consultas e o financeiro |
| Técnica | Teste E2E automatizado |
| Pré-condições | MedAgenda com seed aplicado; conta `admin@medagenda.dev`. |
| Passos / entrada | `specs/05-exporta-relatorio.spec.js`:<br>1. Abrir Relatórios, aba Consultas, período do primeiro dia do mês passado até hoje, e exportar.<br>2. Aba Financeiro, mesmo período, e exportar. |
| Resultado esperado | Indicadores preenchidos na tela; arquivos `relatorio-consultas-<início>-a-<fim>.pdf` e `relatorio-financeiro-<início>-a-<fim>.pdf` válidos. |
| Resultado obtido | Execução automatizada em 07/12/2026 às 23:02 (`npx playwright test` em `tests/e2e`, Docker recriado com `--build` e seed aplicado; rodada com 44 testes, 40 passaram e 4 pulados do CT-053). `05-exporta-relatorio.spec.js` passou nos 4 projetos nos dois testes (consultas e financeiro), 8 de 8: indicadores preenchidos e os dois PDFs baixados com nome no padrão e conteúdo iniciando em `%PDF` ✔. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
