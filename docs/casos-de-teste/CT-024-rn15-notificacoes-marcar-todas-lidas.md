# CT-024 — Notificações por evento e "Marcar todas como lidas"

| Campo | Registro |
|---|---|
| ID | CT-024 |
| Requisito | RN15, RF11 |
| Título | Validar geração de notificações por evento e zeramento imediato do sino ao marcar todas como lidas |
| Técnica | Partição de equivalência (eventos de consulta; caixa com > 10 não lidas) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-Notif` e paciente `QA-Pac-Notif` com conta criados. |
| Passos / entrada | 1. Agendar, confirmar e cancelar consultas para `QA-Pac-Notif` com `QA-Medico-Notif` até acumular 12 notificações não lidas para o paciente (e verificar também as notificações de agendamento e cancelamento no médico).<br>2. Conferir `GET /api/notificacoes/contagem` e o badge do sino no topo da interface.<br>3. Acionar `"Marcar todas como lidas"` (interface e `PATCH /api/notificacoes/lidas`).<br>4. Conferir novamente `GET /api/notificacoes/contagem` e o sino no topo sem recarregar a página. |
| Resultado esperado | 1. Paciente recebe avisos de agendada, confirmada e cancelada; médico recebe avisos de agendada e cancelada.<br>2. Contagem inicial igual a `12`.<br>3 e 4. Todas as notificações marcadas como lidas (`HTTP 200`) e contador do sino atualizado para `0` imediatamente. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): Contagem inicial = `12` ✔; após `PATCH /api/notificacoes/lidas` (`200`), **contagem restante = `2` em vez de `0` (DEFEITO adicional: marca apenas 10 notificações)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-029](https://github.com/marclod/teste-software-medagenda/issues/40) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
