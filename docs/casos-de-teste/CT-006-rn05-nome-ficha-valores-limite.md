# CT-006 — Nome da ficha de paciente nos valores limite (2, 3, 120 e 121 caracteres)

| Campo | Registro |
|---|---|
| ID | CT-006 |
| Requisito | RN05 |
| Título | Validar limites de tamanho do nome no cadastro de ficha de paciente |
| Técnica | Análise de valor limite (2, 3, 120 e 121 caracteres) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev` ou `joana.lima@medagenda.dev`. |
| Passos / entrada | Enviar `POST /api/pacientes` com CPF fictício válido, data de nascimento válida e telefone `(83) 99999-0000`, variando apenas o campo `nome`:<br>1. Nome com 2 caracteres (ex.: `"QA"`).<br>2. Nome com 3 caracteres (ex.: `"QA1"`).<br>3. Nome com 120 caracteres (iniciando por `"QA-"`).<br>4. Nome com 121 caracteres (iniciando por `"QA-"`). |
| Resultado esperado | 1. 2 caracteres → HTTP `400`.<br>2. 3 caracteres → HTTP `201` (ficha criada com o nome exato).<br>3. 120 caracteres → HTTP `201` (ficha criada com o nome exato).<br>4. 121 caracteres → HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 2 chars → `400` ✔; 2) 3 chars → `201` ✔; 3) 120 chars → `201` ✔; 4) 121 chars → `400` ✔. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |
