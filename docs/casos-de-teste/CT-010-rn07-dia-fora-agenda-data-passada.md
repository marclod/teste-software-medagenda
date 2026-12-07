# CT-010 — Agendamento em dia fora da agenda do médico e em data/hora passada

| Campo | Registro |
|---|---|
| ID | CT-010 |
| Requisito | RN07 |
| Título | Recusar agendamento em dia sem atendimento do médico ou em data/hora no passado |
| Técnica | Partição de equivalência (dia fora da agenda; horário no passado) |
| Pré-condições | MedAgenda com seed aplicado; logado como `joana.lima@medagenda.dev`. |
| Passos / entrada | 1. Pela interface (`Agendar consulta`), escolher paciente `Roberto Farias`, médico `Dr. Ricardo Alves` (atende ter e qui), data da **próxima segunda-feira** (ou próximo sábado) e encaixe às `09:00`; confirmar.<br>2. Repetir o envio equivalente via `POST /api/consultas`.<br>3. Enviar `POST /api/consultas` com `inicio` no passado (ex.: ontem às `10:00`, em `America/Sao_Paulo`) para a Dra. Helena. |
| Resultado esperado | 1 e 2. Recusado com HTTP `422` e mensagem `"Horário fora da agenda do médico"`; nenhuma consulta criada.<br>3. Data/hora passada recusada com HTTP `422`. |
| Resultado obtido | Execução em 07/12/2026 10:41 e 10:48 (API): 1–2) Dr. Ricardo na próxima segunda (`2026-12-14 09:00`) → `422` ✔; 3) **Data passada (`2026-12-06 10:00`) em médico que atende no dia aceita com HTTP `201` (DEFEITO adicional)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-009](https://github.com/marclod/teste-software-medagenda/issues/17) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
