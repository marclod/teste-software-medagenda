# CT-015 · Tabela de decisão do retorno gratuito

| Campo | Registro |
|---|---|
| ID | CT-015 |
| Requisito | RN10 |
| Título | Validar condições combinadas para concessão de retorno gratuito (tabela de decisão) |
| Técnica | Tabela de decisão da RN10 (consulta realizada com o mesmo médico? vs. dentro de 30 dias?) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médicos `QA-Med-A` e `QA-Med-B` e fichas `QA-Pac-R1..R4` criados. |
| Passos / entrada | Enviar `POST /api/consultas` com `tipo: "RETORNO"` para as combinações da tabela de decisão da RN10 (a Regra 2, de intervalo acima de 30 dias, é verificada no CT-016):<br>• Regra 1 (Sim / Sim): Consulta REALIZADA com o mesmo médico há menos de 30 dias (usando histórico do seed, ex.: Carlos Lima com Dra. Helena).<br>• Regra 3a (Não / Sim): Apenas consulta AGENDADA (não realizada) com o mesmo médico nos últimos 30 dias.<br>• Regra 3b (Não / Sim): Consulta REALIZADA nos últimos 30 dias, mas com outro médico (`QA-Med-B`, tentando retorno com `QA-Med-A`).<br>• Regra 4 (Não / Não): Sem consulta anterior com o médico. |
| Resultado esperado | • Regra 1: Aceito (HTTP 201) com valor: 0.<br>• Regra 3a: Recusado (HTTP 422) - exige consulta realizada.<br>• Regra 3b: Recusado (HTTP 422) - exige o mesmo médico.<br>• Regra 4: Recusado (HTTP 422). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): Regra 1 (realizada mesmo médico ≤ 30d): 201, valor: 0; Regra 3a (apenas AGENDADA anterior, não realizada): aceita com HTTP 201 e valor: 0 (defeito); Regra 3b (outro médico): 422; Regra 4 (sem anterior): 422. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-004](https://github.com/marclod/teste-software-medagenda/issues/12) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |

Tabela de decisão - RN10 (Retorno gratuito):

| Condição / Ação | Regra 1 | Regra 2 (CT-016) | Regra 3a | Regra 3b | Regra 4 |
|---|---|---|---|---|---|
| Teve consulta Realizada com o mesmo médico? | Sim | Sim | Não (só Agendada) | Não (Realizada com outro médico) | Não (sem consulta anterior) |
| Essa consulta foi nos 30 dias anteriores ao retorno? | Sim | Não (31d) | Sim | Sim | - |
| Retorno permitido (R$ 0,00)? | Sim (201, R$ 0,00) | Não (422) | Não (422) | Não (422) | Não (422) |
| Resultado obtido | 201, R$ 0,00 | ver CT-016 | 201, R$ 0,00 (defeito) | 422 | 422 |
