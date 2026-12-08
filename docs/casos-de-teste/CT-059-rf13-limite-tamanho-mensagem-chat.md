# CT-059 — Assistente virtual: limites de tamanho da mensagem e persistência do histórico

| Campo | Registro |
|---|---|
| ID | CT-059 |
| Requisito | RF13, RNF01 *(derivado da sessão exploratória SE-01)* |
| Título | Validar limites de tamanho da mensagem no chat (0, 1, 500 e 501 caracteres) e persistência em `GET /api/chat` |
| Técnica | Análise de valor limite (0, 1, 500 e 501 caracteres) |
| Pré-condições | MedAgenda com seed aplicado; logado como `ana.souza@email.dev` (paciente). |
| Passos / entrada | 1. Enviar `POST /api/chat` com `mensagem: ""` (0 caracteres).<br>2. Enviar `POST /api/chat` com `mensagem: "a"` (1 caractere).<br>3. Enviar `POST /api/chat` com `mensagem` de exatamente `500` caracteres.<br>4. Enviar `POST /api/chat` com `mensagem` de `501` caracteres.<br>5. Consultar `GET /api/chat` para confirmar a persistência do histórico. |
| Resultado esperado | 1. 0 caracteres → HTTP `400`.<br>2. 1 caractere → HTTP `201`.<br>3. 500 caracteres → HTTP `201`.<br>4. 501 caracteres → HTTP `400`.<br>5. `GET /api/chat` retorna HTTP `200` com as mensagens persistidas. |
| Resultado obtido | Execução em 08/12/2026 14:36 (API): `0` chars → `400` ✔; `1` char → `201` ✔; `500` chars → `201` ✔; `501` chars → `400` ✔; `GET /api/chat` → `200` retornando `10` mensagens persistidas ✔. |
| Situação | **Passou** |
| Evidência | [Sessão exploratória SE-01](../exploratorios/sessao-01-assistente-virtual.md) |
