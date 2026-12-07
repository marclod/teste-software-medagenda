# CT-044 · Senha, mensagens de erro e duração da sessão

| Campo | Registro |
|---|---|
| ID | CT-044 |
| Requisito | RNF02 |
| Título | Não devolver senha nem hash, não mostrar detalhes internos e expirar o token em 8 h |
| Técnica | Suposição de erro |
| Pré-condições | MedAgenda com seed aplicado; token válido de `admin@medagenda.dev`. |
| Passos / entrada | 1. `POST /api/auth/login` com uma conta válida e conferir o corpo da resposta.<br>2. `GET /api/usuarios` e `GET /api/perfil` e procurar os campos `senha` e `senhaHash`.<br>3. Enviar dados quebrados (ex.: JSON inválido em `POST /api/pacientes`) e ler a mensagem de erro.<br>4. Decodificar o token do passo 1 (parte do meio, em base64) e comparar `exp` com `iat`. |
| Resultado esperado | 1 e 2. Nenhuma resposta traz senha ou hash.<br>3. Mensagem curta em português, sem stack trace, nome de arquivo ou detalhe do banco.<br>4. `exp - iat` = 28.800 segundos (8 h). |
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [link em `docs/evidencias/` após execução] |
