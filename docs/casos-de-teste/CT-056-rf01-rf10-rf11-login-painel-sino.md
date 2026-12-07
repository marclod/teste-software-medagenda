# CT-056 · Login, logout, painel e sino

| Campo | Registro |
|---|---|
| ID | CT-056 |
| Requisito | RF01, RF10, RF11 |
| Título | Cada perfil entra, vê o próprio painel e o total de não lidas no sino, e sai |
| Técnica | Partição de equivalência (perfil) |
| Pré-condições | MedAgenda com seed aplicado; contas de admin, recepção, médica e paciente do seed. |
| Passos / entrada | Para cada perfil:<br>1. Entrar pela tela de login.<br>2. Conferir o painel inicial ("Olá, ..." e as informações do dia do perfil).<br>3. Comparar o número do sino com `GET /api/notificacoes/contagem`.<br>4. Clicar em **Sair**. |
| Resultado esperado | Painel certo para cada perfil; número do sino igual ao da API; depois de sair, volta para o login. |
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI (`specs/00-login.spec.js`) e prints do sino] |
