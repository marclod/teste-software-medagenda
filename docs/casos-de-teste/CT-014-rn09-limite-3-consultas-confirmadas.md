# CT-014 — Limite máximo de 3 consultas futuras ativas (incluindo Confirmadas) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-014 |
| Requisito | RN09 |
| Título | Permitir a 3ª consulta futura ativa e recusar a 4ª, contabilizando consultas Confirmadas |
| Técnica | Análise de valor limite (3ª e 4ª consulta) + Partição de equivalência (AGENDADA × CONFIRMADA) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN09` e paciente `QA-Pac-RN09` com conta criados. |
| Passos / entrada | 1. Agendar 1ª, 2ª e 3ª consultas futuras para `QA-Pac-RN09` (dias +4, +5 e +6).<br>2. Tentar agendar a 4ª consulta futura (dia +7) com todas as 3 em `AGENDADA` (pelo portal e pela recepção).<br>3. Confirmar a 1ª consulta (`PATCH /api/consultas/:id/confirmar` → `CONFIRMADA`) e tentar novamente agendar a 4ª consulta futura (dia +7). |
| Resultado esperado | 1. 1ª, 2ª e 3ª consultas aceitas com HTTP `201`.<br>2. 4ª consulta (com 3 `AGENDADA`) recusada com HTTP `422`.<br>3. 4ª consulta (com 1 `CONFIRMADA` + 2 `AGENDADA`) também recusada com HTTP `422`, pois consultas confirmadas são ativas. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 1ª–3ª consultas → `201` ✔; 2) 4ª consulta com 3 `AGENDADA` → `422` ✔; 3) Após confirmar a 1ª (`CONFIRMADA`), **4ª consulta aceita com HTTP `201` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-013](https://github.com/marclod/teste-software-medagenda/issues/21) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
