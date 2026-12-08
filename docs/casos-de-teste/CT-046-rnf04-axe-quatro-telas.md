# CT-046 · Acessibilidade automática (axe)

| Campo | Registro |
|---|---|
| ID | CT-046 |
| Requisito | RNF04 |
| Título | Telas de login, agendar consulta, notificações e assistente sem violações WCAG 2.1 AA |
| Técnica | Verificação automática com axe-core (Playwright, suíte `tests/a11y`) |
| Pré-condições | MedAgenda com seed aplicado; conta de paciente `luiza.costa@email.dev` com as notificações marcadas como lidas (o teste zera pela API antes de cada tela). |
| Passos / entrada | Rodar o axe com as tags `wcag2a`, `wcag2aa`, `wcag21a` e `wcag21aa` em Chromium e Firefox, 1280 e 390 px:<br>1. `/login`<br>2. `/consultas/nova` (com médico e data escolhidos)<br>3. `/notificacoes`<br>4. `/assistente` |
| Resultado esperado | Nenhuma violação nas 4 telas (nome acessível em campos e botões, contraste mínimo de 4,5:1). |
| Resultado obtido | Execução em 07/12/2026 18:30: 1) `/login` sem violações nos 4 projetos ✔; 2, 3 e 4) **`button-name` (critical, WCAG 4.1.2) no botão do sino (`.sino`)** nos 4 projetos ✘. O botão tem só o ícone, sem texto nem `aria-label`; sem notificação não lida, o leitor de tela anuncia apenas "botão". 12 de 12 execuções das telas autenticadas falharam. Teste marcado como defeito conhecido (`test.fail`, DEF-031). Rodada oficial em 07/12/2026 às 23:08 (`npx playwright test` em `tests/a11y`): 16 de 16 conforme o esperado, sendo 4 da tela de login sem violações e 12 falhas esperadas do DEF-031. |
| Situação | **Falhou** |
| Evidência | [Print do terminal](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-046-axe-terminal.png), [print do erro](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-046-axe-erro-button-name.png), [rodada oficial](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-046-a11y-rodada.png), [junit-a11y.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-a11y.xml) e [issue DEF-031](https://github.com/marclod/teste-software-medagenda/issues/49) |
