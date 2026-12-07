# CT-018 — Transições inválidas a partir dos estados finais (Realizada, Cancelada e Faltou) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-018 |
| Requisito | RN11 |
| Título | Impedir qualquer alteração em consultas nos estados finais Realizada, Cancelada e Faltou |
| Técnica | Transição de estados (transições inválidas a partir de estados finais) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; IDs de três consultas existentes no banco, uma em cada estado final: `REALIZADA`, `CANCELADA` e `FALTOU`. |
| Passos / entrada | 1. Sobre a consulta `REALIZADA`, tentar: `PATCH /cancelar`, `PATCH /confirmar`, `PATCH /falta`.<br>2. Sobre a consulta `CANCELADA`, tentar: `PATCH /confirmar`, `PATCH /falta`, `PATCH /cancelar`.<br>3. Sobre a consulta `FALTOU`, tentar: `PATCH /cancelar`, `PATCH /confirmar`.<br>4. Consultar `GET /api/consultas/:id` de cada uma após as tentativas. |
| Resultado esperado | Todas as tentativas devem ser recusadas com HTTP `422`, e os estados originais (`REALIZADA`, `CANCELADA` e `FALTOU`) devem permanecer inalterados. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **`REALIZADA → cancelar` aceito com HTTP `200` (DEFEITO C.1)** ✘; 2) `REALIZADA → confirmar` → `422` ✔; 3) `CANCELADA → confirmar` → `422` ✔; 4) **`FALTOU → cancelar` aceito com HTTP `200` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-024](https://github.com/marclod/teste-software-medagenda/issues/35) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
