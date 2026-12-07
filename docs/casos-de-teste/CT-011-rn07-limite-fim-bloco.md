# CT-011 — Limite de término do bloco da agenda do médico `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-011 |
| Requisito | RN07 |
| Título | Aceitar consulta com início + duração = fim do bloco e recusar 1 minuto após |
| Técnica | Análise de valor limite (início + duração ≤ fim do bloco) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médico de teste `QA-Medico-Bloco` criado com duração `30` min e bloco `09:00–10:00` todos os dias; ficha `QA-Pac-Bloco` criada. |
| Passos / entrada | Para a data `hoje + 4 dias` (em `America/Sao_Paulo`), enviar `POST /api/consultas`:<br>1. `inicio` às `08:59` (antes do bloco).<br>2. `inicio` às `09:30` (termina exatamente às `10:00` = fim do bloco).<br>3. `inicio` às `09:31` (terminaria às `10:01`, 1 min após o fim do bloco). |
| Resultado esperado | 1. `08:59` → recusado com HTTP `422`.<br>2. `09:30` → aceito com HTTP `201` e `fim` às `10:00`.<br>3. `09:31` → recusado com HTTP `422` ("Horário fora da agenda do médico"). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) `08:59` → `422` ✔; 2) `09:30` (fim `10:00`) → `201` ✔; 3) **`09:31` (termina `10:01`, após o bloco `10:00`) aceita com HTTP `201` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-010](https://github.com/marclod/teste-software-medagenda/issues/18) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
