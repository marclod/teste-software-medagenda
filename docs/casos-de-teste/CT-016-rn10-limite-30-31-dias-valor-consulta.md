# CT-016 · Limite de 30 e 31 dias para retorno e valor da primeira consulta

| Campo | Registro |
|---|---|
| ID | CT-016 |
| Requisito | RN10 |
| Título | Aceitar retorno com 30 dias (R$ 0,00), recusar com 31 dias e cobrar valor do médico na primeira consulta |
| Técnica | Análise de valor limite (30 e 31 dias) + Partição de equivalência (PRIMEIRA vs. RETORNO) |
| Pré-condições | Base isolada com seed e acesso de administrador. Preparar uma consulta REALIZADA de Miguel Duarte Neves com a Dra. Helena em 08/12/2026 às 9h (D0), sem outra consulta entre D0 e D+31 com a médica. |
| Passos / entrada | 1. Agendar uma consulta `PRIMEIRA` para 11/01/2027 (D+34), conferir o valor e cancelar a consulta para não atingir o limite da RN09.<br>2. Tentar um retorno em 08/01/2027 (D+31). Em seguida, agendar um retorno em 07/01 (D+30). Usar a mesma médica e o horário das 9h.<br>3. Repetir o pedido de 08/01 enquanto a consulta de 07/01 ainda está agendada. |
| Resultado esperado | 1. HTTP 201 e valor de R$ 200,00.<br>2. HTTP 422 para D+31 e HTTP 201 para D+30, com valor de R$ 0,00.<br>3. HTTP 422 para D+31. Um agendamento não renova o prazo de retorno. |
| Resultado obtido | No reteste de 13/12/2026, às 01h29, a primeira consulta custou R$ 200,00. A API recusou o retorno gratuito no 31º dia. Depois que agendamos o retorno do 30º dia, a API aceitou o mesmo pedido sem que houvesse um novo atendimento (DEF-004). A sequência dos retornos foi 422, 201 e 201. Os dois agendamentos ficaram com valor de R$ 0,00. |
| Situação | **Falhou** |
| Evidência | [Reteste de 13/12/2026](../evidencias/reteste-ct016-ct022-2026-12-13.md#ct-016) · [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-004](https://github.com/marclod/teste-software-medagenda/issues/12) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
