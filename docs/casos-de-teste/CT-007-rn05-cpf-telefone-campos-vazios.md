# CT-007 — Validação de CPF (dígito verificador e duplicidade), telefone e campos vazios `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-007 |
| Requisito | RN05 |
| Título | Recusar CPF com dígito verificador inválido, CPF duplicado, telefone inválido e campos obrigatórios vazios |
| Técnica | Partição de equivalência + Suposição de erro |
| Pré-condições | MedAgenda com seed aplicado; logado como `joana.lima@medagenda.dev` (interface e API). |
| Passos / entrada | 1. Gerar um CPF válido e alterar o último dígito verificador; tentar cadastrar ficha `QA-CPF-Invalido` pela interface (`Pacientes → Novo`) e por `POST /api/pacientes`.<br>2. Cadastrar ficha `QA-CPF-Valido` com CPF válido e tentar cadastrar segunda ficha com o mesmo CPF.<br>3. Tentar cadastrar ficha com telefone `"12345"` (fora do formato `(83) 99999-9999`).<br>4. Enviar `POST /api/pacientes` com campos obrigatórios vazios (`{}`). |
| Resultado esperado | 1. CPF com dígito verificador inválido recusado com HTTP `400` e mensagem de erro na tela.<br>2. CPF duplicado recusado com HTTP `409`.<br>3. Telefone fora do formato recusado com HTTP `400`.<br>4. Campos obrigatórios vazios recusados com HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **CPF com DV inválido (`94786195350`) aceito com HTTP `201` (DEFEITO C.1)** ✘; 2) **CPF duplicado aceito com HTTP `201` em vez de `409` (DEFEITO adicional)** ✘; 3) Telefone `"12345"` → `400` ✔; 4) Campos vazios `{}` → `400` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-006](https://github.com/marclod/teste-software-medagenda/issues/14) e [issue DEF-007](https://github.com/marclod/teste-software-medagenda/issues/15) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
