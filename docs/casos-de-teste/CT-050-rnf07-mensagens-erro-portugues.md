# CT-050 · Mensagens de erro em português e perto do campo

| Campo | Registro |
|---|---|
| ID | CT-050 |
| Requisito | RNF07 |
| Título | Mensagens de erro claras, em português, junto do campo ou da ação |
| Técnica | Partição de equivalência (tipo de erro) |
| Pré-condições | MedAgenda com seed aplicado. |
| Passos / entrada | 1. Login com senha errada.<br>2. Admin em Nova conta: e-mail sem `@` e senha fraca.<br>3. Recepção em Nova ficha: CPF com 10 dígitos.<br>4. Agendar consulta sem escolher horário. |
| Resultado esperado | Em cada caso aparece uma mensagem em português, que explica o problema, perto do campo ou do botão usado, sem código técnico. |
| Resultado obtido | Execução manual entre 07/12/2026 23:57 e 08/12/2026 00:04 (login no Firefox; demais no Chrome). Todas as mensagens em português e sem código técnico ✔. Perto do campo ou da ação: 1. login com senha errada, "E-mail ou senha inválidos" logo acima dos campos ✔; 2a. e-mail sem `@`, balão do navegador junto do campo ✔; 2b. senha `123`, "senha: mínimo de 8 caracteres, com maiúscula, minúscula e número" ✘; 3. CPF com 10 dígitos, "cpf: CPF inválido" ✘; 4. agendar sem horário, "Escolha um horário" ✘. Nos casos 2b, 3 e 4 a mensagem aparece numa faixa no topo da página, longe do campo e do botão, e as duas primeiras trazem o nome interno do campo ("senha:", "cpf:"). |
| Situação | **Falhou** |
| Evidência | [ct-050-1-login.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-050-1-login.png), [ct-050-2a-email.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-050-2a-email.png), [ct-050-2b-senha.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-050-2b-senha.png), [ct-050-3-cpf.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-050-3-cpf.png), [ct-050-4-sem-horario.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-050-4-sem-horario.png) · [issue DEF-034](https://github.com/marclod/teste-software-medagenda/issues/58) |
