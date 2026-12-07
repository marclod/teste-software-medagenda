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
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [link em `docs/evidencias/` após execução] |
