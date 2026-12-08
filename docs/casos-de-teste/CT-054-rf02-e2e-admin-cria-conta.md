# CT-054 · E2E 4: administrador cria uma conta

| Campo | Registro |
|---|---|
| ID | CT-054 |
| Requisito | RF02 (RN01, RN03) |
| Título | Administrador cria uma conta de secretária e ela consegue entrar |
| Técnica | Teste E2E automatizado |
| Pré-condições | MedAgenda com seed aplicado; conta `admin@medagenda.dev`. |
| Passos / entrada | `specs/04-admin-cria-conta.spec.js`:<br>1. Entrar como admin e abrir Nova conta de acesso.<br>2. Perfil Secretária(o), nome e e-mail únicos com prefixo `QA`, senha `Teste@2026`.<br>3. Sair e entrar com a conta nova. |
| Resultado esperado | A conta aparece na lista de usuários e o login abre o painel com "Olá, QA". |
| Resultado obtido | Execução automatizada em 07/12/2026 às 23:02 (`npx playwright test` em `tests/e2e`, Docker recriado com `--build` e seed aplicado; rodada com 44 testes, 40 passaram e 4 pulados do CT-053). `04-admin-cria-conta.spec.js` passou nos 4 projetos: a conta QA de secretária aparece na lista de usuários e o login com ela abre o painel com "Olá, QA" ✔. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
