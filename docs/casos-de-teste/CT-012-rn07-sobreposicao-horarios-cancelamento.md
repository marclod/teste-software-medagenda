# CT-012 — Sobreposição total e parcial de horários e liberação após cancelamento `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-012 |
| Requisito | RN07 |
| Título | Recusar sobreposição total e parcial para o mesmo médico e liberar horário após cancelamento |
| Técnica | Partição de equivalência (mesmo horário, sobreposição parcial, horário cancelado) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médico `QA-Medico-Conflito` (duração 30 min, bloco `09:00–12:00`) e duas fichas `QA-Pac-1` e `QA-Pac-2` criadas. |
| Passos / entrada | 1. Agendar `QA-Pac-1` com `QA-Medico-Conflito` em `hoje + 4 dias` às `09:00` (duração 30 min → `09:00–09:30`).<br>2. Tentar agendar `QA-Pac-2` com o mesmo médico às `09:00` (sobreposição total).<br>3. Tentar agendar `QA-Pac-2` com o mesmo médico às `09:15` (sobreposição parcial: `09:15–09:45`).<br>4. Cancelar a consulta de `QA-Pac-1` (`PATCH /api/consultas/:id/cancelar`) e agendar `QA-Pac-2` às `09:00`. |
| Resultado esperado | 1. Aceito com HTTP `201`.<br>2. Sobreposição total recusada com HTTP `409` ("Horário já ocupado").<br>3. Sobreposição parcial recusada com HTTP `409`.<br>4. Cancelamento retorna `200` e novo agendamento às `09:00` é aceito com HTTP `201`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 1ª `09:00` → `201` ✔; 2) Sobreposição total `09:00` → `409` ✔; 3) **Sobreposição parcial `09:15` aceita com HTTP `201` em vez de `409` (DEFEITO C.1)** ✘; 4) Cancelar `200` e reagendar `09:00` → `201` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-011](https://github.com/marclod/teste-software-medagenda/issues/19) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
