# CT-020 — Prazo de 24 horas para cancelamento pelo paciente (23h59 e 24h01) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-020 |
| Requisito | RN12 |
| Título | Recusar cancelamento pelo paciente a 23h59 do horário, aceitar a 24h01 e permitir pela recepção |
| Técnica | Análise de valor limite (23h59 e 24h01) + Partição de equivalência (paciente × recepção) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN12` (agenda `00:00–23:59`) e paciente `QA-Pac-RN12` com conta criados; hora atual em `America/Sao_Paulo` anotada. |
| Passos / entrada | 1. Agendar consulta para `QA-Pac-RN12` em `agora + 23h59` (1439 min); com o token do paciente (e pela interface), tentar cancelar (`PATCH /api/consultas/:id/cancelar` com motivo).<br>2. Agendar consulta para `QA-Pac-RN12` em `agora + 24h01` (1441 min); com o token do paciente, cancelar.<br>3. Com `joana.lima@medagenda.dev` (recepção), cancelar a consulta do passo 1 (`< 24h`). |
| Resultado esperado | 1. Cancelamento pelo paciente a `23h59` → recusado com HTTP `422` ("Cancelamento pelo paciente só é possível até 24 horas antes. Fale com a recepção."); status permanece `AGENDADA`.<br>2. Cancelamento pelo paciente a `24h01` → aceito com HTTP `200`; status `CANCELADA`.<br>3. Cancelamento pela recepção com `< 24h` → aceito com HTTP `200`; status `CANCELADA`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **Paciente cancela a `23h59` aceito com HTTP `200` em vez de `422` (DEFEITO C.1)** ✘; 2) Paciente cancela a `> 24h` → `200` ✔; 3) Recepção cancela a `5h` → `200` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-023](https://github.com/marclod/teste-software-medagenda/issues/31) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
