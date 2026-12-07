# CT-008 — Data de nascimento da ficha nos valores limite (hoje e amanhã) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-008 |
| Requisito | RN05 |
| Título | Aceitar data de nascimento igual a hoje e recusar data de nascimento futura (amanhã) |
| Técnica | Análise de valor limite (hoje / hoje + 1 dia, em `America/Sao_Paulo`) |
| Pré-condições | MedAgenda com seed aplicado; logado como `joana.lima@medagenda.dev` (interface e API); data atual em `America/Sao_Paulo` anotada. |
| Passos / entrada | 1. Cadastrar ficha `QA-Nasc-Hoje` com `dataNascimento` igual à data de hoje (pela interface e via `POST /api/pacientes`).<br>2. Cadastrar ficha `QA-Nasc-Amanha` com `dataNascimento` igual à data de amanhã (`hoje + 1 dia`). |
| Resultado esperado | 1. Nascimento hoje → aceito com HTTP `201`.<br>2. Nascimento amanhã → recusado com HTTP `400` (data de nascimento não pode ser posterior a hoje). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) Nascimento hoje (`2026-12-07`) → `201` ✔; 2) **Nascimento amanhã (`2026-12-08`) aceito com HTTP `201` em vez de `400` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-008](https://github.com/marclod/teste-software-medagenda/issues/16) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
