# CT-055 · E2E 5: exportação de relatório

| Campo | Registro |
|---|---|
| ID | CT-055 |
| Requisito | RF15 (RN16, RN17) |
| Título | Exportar em PDF o relatório de consultas e o financeiro |
| Técnica | Partição de equivalência (relatório de consultas × financeiro) |
| Pré-condições | MedAgenda com seed aplicado; conta `admin@medagenda.dev`. |
| Passos / entrada | `specs/05-exporta-relatorio.spec.js`:<br>1. Abrir Relatórios, aba Consultas, período do primeiro dia do mês passado até hoje, e exportar.<br>2. Aba Financeiro, mesmo período, e exportar. |
| Resultado esperado | Indicadores preenchidos na tela; arquivos `relatorio-consultas-<início>-a-<fim>.pdf` e `relatorio-financeiro-<início>-a-<fim>.pdf` válidos. |
| Resultado obtido | Na mesma rodada de 07/12/2026 às 23h02, os dois testes de `05-exporta-relatorio.spec.js` passaram nos 4 projetos (8 de 8). Tanto a aba Consultas quanto a Financeiro renderizaram os números do período e geraram os downloads em PDF com a nomenclatura esperada e cabeçalho válido. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
