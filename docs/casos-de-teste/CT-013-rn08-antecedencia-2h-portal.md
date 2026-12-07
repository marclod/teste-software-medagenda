# CT-013 — Antecedência mínima de 2 horas para o paciente (1h59, 2h00 e 2h01) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-013 |
| Requisito | RN08 |
| Título | Validar antecedência mínima de 2 horas no portal e ausência dessa restrição na recepção |
| Técnica | Análise de valor limite (1h59, 2h00 e 2h01) + Partição de equivalência (portal × recepção) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN08` com bloco amplo (`00:00–23:59`, 15 min) e paciente `QA-Pac-RN08` com conta criados; hora atual em `America/Sao_Paulo` anotada (executar longe da virada da meia-noite). |
| Passos / entrada | 1. Logado como `QA-Pac-RN08` (portal/API `POST /api/consultas`), tentar agendar para `agora + 1h59` (119 min).<br>2. Tentar agendar para `agora + 2h00` (120 min exatos).<br>3. Tentar agendar para `agora + 2h01` (121 min).<br>4. Logado como `joana.lima@medagenda.dev` (recepção, interface e API), agendar consulta para outro paciente com `agora + 30 min` (menos de 2h). |
| Resultado esperado | 1. `1h59` pelo paciente → recusado com HTTP `422` ("Agende com pelo menos 2 horas de antecedência").<br>2. `2h00` pelo paciente → aceito com HTTP `201` (ou registrar comportamento exato no segundo de fronteira).<br>3. `2h01` pelo paciente → aceito com HTTP `201`.<br>4. Recepção com `< 2h` → aceito com HTTP `201`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **Portal `1h59` (119 min) aceito com HTTP `201` em vez de `422` (DEFEITO C.1)** ✘; 2) Portal `2h00` → `201` ✔; 3) Portal `2h01` → `201` ✔; 4) Recepção `30 min` → `201` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-012](https://github.com/marclod/teste-software-medagenda/issues/20) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
