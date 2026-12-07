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
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [prints em `docs/evidencias/` após execução] |
