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
| Resultado obtido | Execução automatizada em 07/12/2026 às 23:02 (`npx playwright test` em `tests/e2e`, Docker recriado com `--build` e seed aplicado; rodada com 44 testes, 40 passaram e 4 pulados do CT-053). `00-login.spec.js` passou para os 4 perfis (admin, secretaria, médica e paciente) nos 4 projetos, 16 de 16: painel com "Olá, ...", número do sino igual a `GET /api/notificacoes/contagem` e retorno à tela de login após Sair ✔. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
