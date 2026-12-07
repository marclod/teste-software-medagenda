# CT-004 — Força da senha na criação e na redefinição administrativa

| Campo | Registro |
|---|---|
| ID | CT-004 |
| Requisito | RN03 |
| Título | Validar requisitos mínimos de senha na criação e na redefinição pelo administrador |
| Técnica | Partição de equivalência + Análise de valor limite (7 e 8 caracteres) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`. |
| Passos / entrada | 1. Enviar `POST /api/usuarios` (perfil `SECRETARIA`, e-mails únicos) testando 5 senhas:<br>   a) `Ab12345` (7 caracteres — limite inferior inválido)<br>   b) `abcdefgh1` (sem letra maiúscula)<br>   c) `ABCDEFGH1` (sem letra minúscula)<br>   d) `Abcdefgh` (sem número)<br>   e) `Ab123456` (8 caracteres, maiúscula, minúscula e número — limite válido)<br>2. Com o usuário criado em (1e), enviar `POST /api/usuarios/:id/senha` com `{ "novaSenha": "fraca" }`. |
| Resultado esperado | 1. Casos (a), (b), (c) e (d) recusados com HTTP `400`; caso (e) aceito com HTTP `201`.<br>2. Redefinição com senha fraca recusada com HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1a) `Ab12345` (7 chars) → `400`; 1b) sem maiúscula → `400`; 1c) sem minúscula → `400`; 1d) sem número → `400`; 1e) `Ab123456` (8 chars) → `201`; 2) Redefinição fraca → `400`. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |
