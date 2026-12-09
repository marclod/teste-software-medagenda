# CT-001 — Login de conta inativa

| Campo | Registro |
|---|---|
| ID | CT-001 |
| Requisito | RN04 — Recusar o login de conta desativada |
| Título | Verificar o login de uma conta inativa |
| Técnica | Partição de equivalência por estado da conta. Uma conta ativa serviu de controle. |
| Pré-condições | MedAgenda local com seed aplicado e conta de demonstração marcada como **Inativa**. |
| Passos / entrada | Conferir o estado da conta, encerrar a sessão anterior e tentar entrar pela tela de login com a conta inativa de demonstração. |
| Resultado esperado | Acesso recusado e nenhuma sessão emitida. |
| Resultado obtido | A interface abriu o painel da recepção. Nos cenários equivalentes, o Jest registrou emissão de token e o Cucumber recebeu HTTP `200`. |
| Situação | **Falhou** |
| Evidência | Dois prints anexados à [issue DEF-001](https://github.com/marclod/teste-software-medagenda/issues/2) e [relatórios de API e BDD](https://github.com/marclod/teste-software-medagenda/actions/runs/47690501304#artifacts). |
