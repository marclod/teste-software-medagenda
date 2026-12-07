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
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI] |
