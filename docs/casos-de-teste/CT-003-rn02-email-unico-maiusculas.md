# CT-003 — E-mail único sem diferenciar maiúsculas de minúsculas

| Campo | Registro |
|---|---|
| ID | CT-003 |
| Requisito | RN02 |
| Título | Recusar e-mail duplicado em maiúsculas e aceitar login com maiúsculas |
| Técnica | Suposição de erro / Partição de equivalência (variação de caixa no e-mail) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`. |
| Passos / entrada | 1. Criar conta via `POST /api/usuarios` com `email: "qa-rn02@example.test"`, perfil `SECRETARIA` e senha válida.<br>2. Enviar `POST /api/usuarios` com `email: "QA-RN02@EXAMPLE.TEST"`, mesmo perfil e senha válida.<br>3. Pela interface web (`http://localhost:8080/login`), fazer login digitando `QA-RN02@EXAMPLE.TEST` e a senha cadastrada. |
| Resultado esperado | 1. Primeiro cadastro aceito com HTTP `201`.<br>2. Segundo cadastro recusado com HTTP `409` ("E-mail já cadastrado").<br>3. Login pela interface aceito normalmente, abrindo o painel da recepção. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 1º cadastro → HTTP `201`; 2) 2º cadastro com mesmo e-mail em MAIÚSCULAS → HTTP `409` ("E-mail já cadastrado"); 3) Login em MAIÚSCULAS → HTTP `200`. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |
