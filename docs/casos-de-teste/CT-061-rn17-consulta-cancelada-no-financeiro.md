# CT-061 — Relatório financeiro não deve contabilizar consulta CANCELADA

| Campo | Registro |
|---|---|
| ID | CT-061 |
| Requisito | RN17, RF15 *(derivado da sessão exploratória SE-02)* |
| Título | Garantir que uma consulta com status CANCELADA não componha receita nem atendimentos no relatório financeiro |
| Técnica | Partição de equivalência (status `CANCELADA` fora da receita) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médico fictício `QA-Med-CT061` (`valorConsulta: 250`) e paciente `QA-Pac-CT061` criados. |
| Passos / entrada | 1. Agendar uma consulta para `QA-Pac-CT061` com `QA-Med-CT061` em `hoje + 4 dias` (`valor: 250`).<br>2. Cancelar a consulta (`PATCH /api/consultas/:id/cancelar` → status `CANCELADA`).<br>3. Consultar `GET /api/relatorios/financeiro?inicio=<d+4>&fim=<d+5>&medicoId=<QA-Med-CT061>`. |
| Resultado esperado | Conforme a **RN17** ("receita = soma dos valores das consultas **realizadas** no período"), o relatório deve retornar `receita: 0`, `atendimentos: 0` e `ticketMedio: 0`. |
| Resultado obtido | Execução em 08/12/2026 14:36 (API): mesmo com a consulta em status `CANCELADA`, o financeiro retornou HTTP `200` com **`receita: 250`, `atendimentos: 1` e `ticketMedio: 250`** (o backend exclui apenas `FALTOU`) ✘. |
| Situação | **Falhou** |
| Evidência | [Sessão exploratória SE-02](../exploratorios/sessao-02-relatorios-e-pdfs.md) · [issue DEF-017](https://github.com/marclod/teste-software-medagenda/issues/25) |
