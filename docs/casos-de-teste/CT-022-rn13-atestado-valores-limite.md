# CT-022 — Dias de atestado nos valores limite (-1, 0, 15 e 16 dias) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-022 |
| Requisito | RN13 |
| Título | Validar faixa inteira de 0 a 15 dias para atestado no prontuário |
| Técnica | Análise de valor limite (-1, 0, 15 e 16 dias) |
| Pré-condições | MedAgenda com seed aplicado; consulta da Dra. Helena em status `EM_ATENDIMENTO`; token da `helena.costa@medagenda.dev`. |
| Passos / entrada | Enviar `PUT /api/consultas/:id/prontuario` com `diagnostico: "Teste limite atestado"` variando `atestadoDias`:<br>1. `atestadoDias: -1`<br>2. `atestadoDias: 0`<br>3. `atestadoDias: 15`<br>4. `atestadoDias: 16` |
| Resultado esperado | 1. `-1` → recusado com HTTP `400` ("atestadoDias: de 0 a 15").<br>2. `0` → aceito com HTTP `200`.<br>3. `15` → aceito com HTTP `200`.<br>4. `16` → recusado com HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **`atestadoDias: -1` aceito com HTTP `200` em vez de `400` (DEFEITO C.1)** ✘; 2) `0` → `200` ✔; 3) `15` → `200` ✔; 4) `16` → `400` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-026](https://github.com/marclod/teste-software-medagenda/issues/37) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
