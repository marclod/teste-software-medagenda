# CT-001 · Login de conta inativa

| Campo | Registro |
|---|---|
| ID | CT-001 |
| Requisito | RN04 · Recusar o login de conta desativada |
| Título | Verificar o login de uma conta inativa |
| Técnica | Partição de equivalência por estado da conta. Uma conta ativa serviu de controle. |
| Pré-condições | MedAgenda local com seed aplicado e conta de demonstração pedro.santos@medagenda.dev marcada como Inativa. |
| Passos / entrada | Conferir o estado da conta pedro.santos@medagenda.dev, encerrar a sessão anterior e tentar entrar pela tela de login (e via POST /api/auth/login) com pedro.santos@medagenda.dev e senha Secretaria@2026. |
| Resultado esperado | Acesso recusado na interface com mensagem de conta desativada, retorno HTTP 401 ou 403 na API e nenhum token JWT ou sessão emitida. |
| Resultado obtido | Em 06/12/2026, por volta das 15h12, a interface abriu o painel da recepção. Às 16h17, no CI, o Jest registrou a emissão de um token e o Cucumber recebeu HTTP 200. |
| Situação | **Falhou** |
| Evidência | Dois prints anexados à [issue DEF-001](https://github.com/marclod/teste-software-medagenda/issues/2) e [relatórios de API e BDD](https://github.com/marclod/teste-software-medagenda/actions/runs/47690501304#artifacts). |
