# CT-016 — Limite de 30 e 31 dias para retorno e valor da primeira consulta

| Campo | Registro |
|---|---|
| ID | CT-016 |
| Requisito | RN10 |
| Título | Aceitar retorno com 30 dias (R$ 0,00), recusar com 31 dias e cobrar valor do médico na primeira consulta |
| Técnica | Análise de valor limite (30 e 31 dias) + Partição de equivalência (PRIMEIRA × RETORNO) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; identificada no histórico do seed uma consulta `REALIZADA` de paciente com a Dra. Helena (`valorConsulta: 200`), anotando sua data `D0`. |
| Passos / entrada | 1. Agendar `tipo: "PRIMEIRA"` para o paciente com a Dra. Helena em dia útil futuro e verificar o campo `valor` na API e na interface.<br>2. Agendar `tipo: "RETORNO"` para o mesmo paciente e mesma médica na data `D0 + 30 dias` (ajustando para horário válido dentro dos 30 dias exatos).<br>3. Tentar agendar `tipo: "RETORNO"` na data `D0 + 31 dias`. |
| Resultado esperado | 1. Primeira consulta criada (HTTP `201`) com `valor: 200` (`R$ 200,00`).<br>2. Retorno em até 30 dias aceito (HTTP `201`) com `valor: 0` (`R$ 0,00`).<br>3. Retorno com 31 dias recusado com HTTP `422`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) Primeira consulta Dra. Helena → `201`, `valor: 200` ✔; 2) Retorno ≤ 30d (`25/12`) → `201`, `valor: 0` ✔; 3) Retorno > 30d da realizada (`28/12`, 32d após `26/11`) → **`201` por efeito cascata do defeito da RN10** (aceitou a consulta `AGENDADA` de `08/12` como anterior) ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-004](https://github.com/marclod/teste-software-medagenda/issues/12) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
