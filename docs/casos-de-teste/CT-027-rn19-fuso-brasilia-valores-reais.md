# CT-027 — Horário de Brasília perto da meia-noite e formato de valores em reais

| Campo | Registro |
|---|---|
| ID | CT-027 |
| Requisito | RN19 |
| Título | Exibir datas/horas em Brasília (dd/mm/aaaa hh:mm) perto da meia-noite e valores no formato R$ 200,00 |
| Técnica | Suposição de erro (conversão UTC × Brasília após 21:00) + Partição de equivalência |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Med-RN19` (`valorConsulta: 200`, agenda até `23:59`) e paciente `QA-Pac-RN19` com conta criados; consulta agendada para `hoje + 4 dias` às `22:30` (horário de Brasília — corresponde a `01:30` do dia seguinte em UTC). |
| Passos / entrada | 1. Abrir o detalhe da consulta pela interface web (`http://localhost:8080/consultas/:id`).<br>2. Conferir a notificação gerada em `Notificações`.<br>3. Baixar o comprovante em PDF (`GET /api/consultas/:id/comprovante.pdf`) e o relatório de consultas em PDF cobrindo essa data (`GET /api/relatorios/consultas.pdf`). |
| Resultado esperado | Interface, notificação, comprovante PDF e relatório PDF devem exibir a data e hora em Brasília (`dd/mm/aaaa 22:30`, não `01:30` do dia seguinte em UTC) e o valor no formato `R$ 200,00`. |
| Resultado obtido | Execução em 07/12/2026 10:48 (API + leitura de PDF): Notificação exibiu `11/12/2026, 22:30` ✔; Comprovante PDF exibiu `11/12/2026, 22:30` e `R$ 200,00` ✔; **Relatório de consultas PDF exibiu `12/12 01:30` (UTC, dia seguinte e sem ano — DEFEITO adicional RN19)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md), [CT-027-comprovante-22h30.pdf](../evidencias/CT-027-comprovante-22h30.pdf) e [CT-027-relatorio-consultas-utc.pdf](../evidencias/CT-027-relatorio-consultas-utc.pdf) · [issue DEF-027](https://github.com/marclod/teste-software-medagenda/issues/38) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
