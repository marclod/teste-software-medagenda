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
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI, com os PDFs anexados] |
