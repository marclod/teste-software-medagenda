# CT-019 — Restrições de transição: iniciar fora do dia, falta antes do horário e finalizar sem diagnóstico `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-019 |
| Requisito | RN11 |
| Título | Recusar início de atendimento fora do dia, falta antes do horário e finalização sem diagnóstico |
| Técnica | Transição de estados (pré-condições de guarda nas transições) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN11` (logado) e ficha `QA-Pac-RN11` criados. |
| Passos / entrada | 1. Agendar consulta para `hoje + 4 dias`, confirmar (`CONFIRMADA`) e tentar `PATCH /api/consultas/:id/iniciar` com o token do médico.<br>2. Sobre uma consulta futura `AGENDADA`, tentar `PATCH /api/consultas/:id/falta` com token do admin.<br>3. Sobre uma consulta `EM_ATENDIMENTO` (sem diagnóstico salvo), tentar `PATCH /api/consultas/:id/finalizar` com o token do médico. |
| Resultado esperado | 1. Iniciar fora do dia da consulta → recusado com HTTP `422`.<br>2. Falta antes do horário marcado → recusado com HTTP `422` ("Só é possível registrar falta depois do horário da consulta").<br>3. Finalizar sem diagnóstico → recusado com HTTP `422` ("Registre o prontuário com diagnóstico antes de finalizar"). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **Iniciar atendimento em consulta de `hoje + 4 dias` aceito com HTTP `200` (DEFEITO C.1)** ✘; 2) Falta antes do horário → `422` ✔; 3) Finalizar sem diagnóstico → `422` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-025](https://github.com/marclod/teste-software-medagenda/issues/36) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
