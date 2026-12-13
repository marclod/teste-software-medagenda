# CT-039 · Conferir receita e os totais do financeiro

| Campo | Registro |
|---|---|
| ID | CT-039 |
| Requisito | RN17 e RF15 |
| Título | Conferir receita e os totais do financeiro |
| Técnica | Partição de equivalência pelo estado da consulta |
| Pré-condições | Administrador da instância de testes. Use uma consulta realizada com valor conhecido e uma agendada no mesmo período. Tenha também um cenário com apenas consulta agendada. |
| Passos / entrada | Consulte o financeiro na tela e pela API para o mesmo período e filtro. Compare o total de atendimentos e a soma das realizadas com ticket médio e agrupamentos. Exporte o PDF e confira os mesmos indicadores. |
| Resultado esperado | Somente realizadas entram na receita e nos atendimentos. Ticket médio é receita dividida pelo total de realizadas. Com somente agendadas, os três indicadores ficam zerados. PDF e tela mostram os mesmos números. |
| Resultado obtido | 07/12/2026. Na API, uma consulta apenas agendada gerou 1 atendimento, receita de R$ 125,50 e ticket médio de R$ 125,50. O esperado era zero nos três indicadores. O desvio reapareceu no reteste. A exportação pela interface gerou o PDF. |
| Situação | **Falhou** |
| Evidência | [Rodada local](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-039) · [DEF-017 (#25)](https://github.com/marclod/teste-software-medagenda/issues/25) |
