# CT-022 · Dias de atestado nos valores limite (-1, 0, 1, 14, 15 e 16 dias)

| Campo | Registro |
|---|---|
| ID | CT-022 |
| Requisito | RN13 |
| Título | Validar faixa inteira de 0 a 15 dias para atestado no prontuário |
| Técnica | Análise de valor limite (-1, 0, 1, 14, 15 e 16 dias) |
| Pré-condições | Base isolada com seed, consulta da Dra. Helena Costa em `EM_ATENDIMENTO` e sessão da própria médica. |
| Passos / entrada | 1. Enviar seis requisições `PUT /api/consultas/:id/prontuario`, mantendo o diagnóstico e variando `atestadoDias` na ordem -1, 0, 1, 14, 15 e 16.<br>2. Consultar o prontuário após cada envio e conferir quantos dias ficaram gravados. |
| Resultado esperado | HTTP 400 para -1 e 16, com a mensagem `atestadoDias: de 0 a 15`, sem alterar o prontuário. HTTP 200 para 0, 1, 14 e 15, com o valor enviado. |
| Resultado obtido | No reteste de 13/12/2026, às 01h29, a API aceitou -1, 0, 1, 14 e 15 (HTTP 200). A leitura confirmou a gravação de -1 dia (DEF-026). Ao receber 16, a API respondeu 400 e manteve os 15 dias anteriores. |
| Situação | **Falhou** |
| Evidência | [Reteste de 13/12/2026](../evidencias/reteste-ct016-ct022-2026-12-13.md#ct-022) · [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-026](https://github.com/marclod/teste-software-medagenda/issues/37) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
