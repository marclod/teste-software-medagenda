# CT-046 · Acessibilidade automática (axe)

| Campo | Registro |
|---|---|
| ID | CT-046 |
| Requisito | RNF04 |
| Título | Telas de login, agendar consulta, notificações e assistente sem violações WCAG 2.1 AA |
| Técnica | Verificação automática com axe-core (Playwright) |
| Pré-condições | MedAgenda com seed aplicado; conta de paciente `luiza.costa@email.dev`. |
| Passos / entrada | Rodar o axe com as tags `wcag2a`, `wcag2aa`, `wcag21a` e `wcag21aa` em:<br>1. `/login`<br>2. `/consultas/nova`<br>3. `/notificacoes`<br>4. `/assistente` |
| Resultado esperado | Nenhuma violação nas 4 telas (nome acessível em campos e botões, contraste mínimo de 4,5:1). |
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI] |
