# CT-043 · Códigos de erro da API (404 e 401)

| Campo | Registro |
|---|---|
| ID | CT-043 |
| Requisito | RNF01 |
| Título | Retornar 404 para identificador malformado ou inexistente e 401 sem sessão válida |
| Técnica | Suposição de erro |
| Pré-condições | MedAgenda com seed aplicado; token válido de `admin@medagenda.dev`. |
| Passos / entrada | 1. `GET /api/consultas/123` (id malformado) com token válido.<br>2. `GET /api/consultas/000000000000000000000000` (id no formato certo, mas inexistente) com token válido.<br>3. `GET /api/perfil` sem o cabeçalho `Authorization`.<br>4. `GET /api/perfil` com um token alterado (último caractere trocado). |
| Resultado esperado | 1 e 2. HTTP `404`.<br>3 e 4. HTTP `401`. |
| Resultado obtido | Execução pela API em 08/12/2026 às 00:32 (PowerShell, token de `admin@medagenda.dev`). 1. `GET /api/consultas/123` retornou `404` "Consulta não encontrada" ✔; 2. `GET /api/consultas/000000000000000000000000` retornou `404` ✔; 3. `GET /api/perfil` sem `Authorization` retornou `401` "Faça login para continuar" ✔; 4. `GET /api/perfil` com o último caractere do token trocado retornou `401` ✔. |
| Situação | **Passou** |
| Evidência | [ct-043-044-api.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-043-044-api.png) e [api-ct043-ct044.txt](../evidencias/rodada-ct043-057-2026-12-07/relatorios/api-ct043-ct044.txt) |
