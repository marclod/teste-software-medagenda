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
| Resultado obtido | Execução pela API em 08/12/2026 às 00:32 (PowerShell, conta `admin@medagenda.dev`). 1. Resposta do login sem `senha` nem `senhaHash` ✔; 2. `GET /api/usuarios` (14 usuários) e `GET /api/perfil` sem `senha` nem `senhaHash` ✔; 3. `POST /api/pacientes` com JSON inválido retornou `400` "JSON inválido", sem stack trace nem detalhe interno ✔; 4. token com `exp - iat` = `28800` segundos (8 h) ✔. |
| Situação | **Passou** |
| Evidência | [ct-043-044-api.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-043-044-api.png) e [api-ct043-ct044.txt](../evidencias/rodada-ct043-057-2026-12-07/relatorios/api-ct043-ct044.txt) |
