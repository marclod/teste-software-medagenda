# CT-054 · E2E 4: administrador cria uma conta

| Campo | Registro |
|---|---|
| ID | CT-054 |
| Requisito | RF02 (RN01, RN03) |
| Título | Administrador cria uma conta de secretária e ela consegue entrar |
| Técnica | Tabela de decisão (perfil × ação: criar conta de acesso; aqui a combinação administrador × criar secretária, as demais estão no CT-028) |
| Pré-condições | MedAgenda com seed aplicado; conta `admin@medagenda.dev`. |
| Passos / entrada | `specs/04-admin-cria-conta.spec.js`:<br>1. Entrar como admin e abrir Nova conta de acesso.<br>2. Perfil Secretária(o), nome e e-mail únicos com prefixo `QA`, senha `Teste@2026`.<br>3. Sair e entrar com a conta nova. |
| Resultado esperado | A conta aparece na lista de usuários e o login abre o painel com "Olá, QA". |
| Resultado obtido | Na mesma rodada de 07/12/2026 às 23h02, o fluxo `04-admin-cria-conta.spec.js` passou nos 4 projetos: o cadastro da nova secretária foi listado em Usuários e o acesso subsequente com e-mail e senha recém-criados carregou o painel inicial normalmente. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
