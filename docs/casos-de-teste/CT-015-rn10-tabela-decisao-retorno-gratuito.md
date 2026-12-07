# CT-015 — Tabela de decisão do retorno gratuito `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-015 |
| Requisito | RN10 |
| Título | Validar condições combinadas para concessão de retorno gratuito (tabela de decisão) |
| Técnica | Tabela de decisão (consulta anterior realizada? × mesmo médico? × dentro de 30 dias?) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médicos `QA-Med-A` e `QA-Med-B` e fichas `QA-Pac-R1..R4` criados. |
| Passos / entrada | Enviar `POST /api/consultas` com `tipo: "RETORNO"` para cada combinação da tabela abaixo:<br>• **Regra 1:** Sem consulta anterior com o médico.<br>• **Regra 2:** Apenas consulta `AGENDADA` (não realizada) com o mesmo médico nos últimos 30 dias.<br>• **Regra 3:** Consulta `REALIZADA` nos últimos 30 dias, mas com **outro médico** (`QA-Med-B`, tentando retorno com `QA-Med-A`).<br>• **Regra 4:** Consulta `REALIZADA` com o **mesmo médico** há menos de 30 dias (usando histórico do seed, ex.: Carlos Lima com Dra. Helena). |
| Resultado esperado | • **Regra 1:** Recusado (HTTP `422`).<br>• **Regra 2:** Recusado (HTTP `422`) — exige consulta **realizada**.<br>• **Regra 3:** Recusado (HTTP `422`) — exige o **mesmo médico**.<br>• **Regra 4:** Aceito (HTTP `201`) com `valor: 0`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): R1 (sem anterior) → `422` ✔; **R2 (apenas `AGENDADA` anterior, não realizada) aceita com HTTP `201` e `valor: 0` (DEFEITO C.1)** ✘; R3 (outro médico) → `422` ✔; R4 (realizada mesmo médico ≤ 30d) → `201`, `valor: 0` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-004](https://github.com/marclod/teste-software-medagenda/issues/12) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |

**Tabela de decisão — RN10 (Retorno gratuito):**

| Condição / Ação | R1 | R2 | R3 | R4 | R5 (CT-016) |
|---|---|---|---|---|---|
| Teve consulta anterior **Realizada**? | Não | Não (Agendada) | Sim | Sim | Sim |
| Mesmo médico? | — | Sim | Não | Sim | Sim |
| Até 30 dias antes do retorno? | — | Sim | Sim | Sim (≤ 30d) | Não (31d) |
| **Retorno permitido (R$ 0,00)?** | **Não (422)** | **Não (422)** | **Não (422)** | **Sim (201, R$ 0,00)** | **Não (422)** |
