# CT-025 — Assistente virtual: detecção de urgência com maiúsculas e sem acento `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-025 |
| Requisito | RN18 |
| Título | Orientar ligar para o SAMU (192) em mensagens de urgência independentemente de maiúsculas ou acentos |
| Técnica | Partição de equivalência (minúsculas com acento, MAIÚSCULAS, sem acento) |
| Pré-condições | MedAgenda com seed aplicado (sem `IA_API_KEY`, assistente local); logado como paciente (`ana.souza@email.dev` ou `QA-Pac`). |
| Passos / entrada | Enviar pela tela do Assistente Virtual (e via `POST /api/chat`) as mensagens:<br>1. `"estou com dor no peito"` (minúsculas)<br>2. `"ESTOU COM DOR NO PEITO"` (MAIÚSCULAS)<br>3. `"Tive uma CONVULSÃO"` (MAIÚSCULAS com acento)<br>4. `"Tive uma CONVULSAO"` (MAIÚSCULAS sem acento) |
| Resultado esperado | Todas as 4 mensagens devem receber orientação explícita para ligar para o **SAMU (192)** ou procurar pronto-socorro/UPA. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) `"estou com dor no peito"` → SAMU 192 ✔; 2) **`"ESTOU COM DOR NO PEITO"` → sem SAMU ✘**; 3) **`"Tive uma CONVULSÃO"` → `"Não entendi..."` ✘**; 4) **`"Tive uma CONVULSAO"` → `"Não entendi..."` ✘ (DEFEITO C.1 CRÍTICO)**. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-003](https://github.com/marclod/teste-software-medagenda/issues/10) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
