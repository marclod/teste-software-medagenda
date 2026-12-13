# CT-035 · Atualizar o perfil e usar notificações e assistente

| Campo | Registro |
|---|---|
| ID | CT-035 |
| Requisito | Matriz 2.1, linhas 14 a 16, RF13 e RF14 |
| Título | Atualizar o perfil e usar notificações e assistente |
| Técnica | Tabela de decisão |
| Pré-condições | Sessões dos quatro perfis e contas fictícias destinadas a edição. Separe um médico de teste para verificar seus dados profissionais. |
| Passos / entrada | Em cada perfil, abra Meu perfil e valide atualização dos dados próprios. Confira acesso ao sino, à página de notificações e ao assistente com uma pergunta comum sobre o sistema. Pela API, verifique os mesmos acessos e a regra externa de alteração dos dados profissionais. |
| Resultado esperado | Os quatro perfis podem editar nome, telefone e senha próprios e usar notificações e assistente. Somente o administrador pode alterar valor, duração, agenda e CRM do médico. |
| Resultado obtido | 07/12/2026. Os quatro perfis alteraram e conferiram o próprio nome, telefone e senha. Na sessão médica, o campo de valor da consulta apareceu editável na primeira execução e na confirmação, embora a matriz atribua essa edição ao administrador. A divergência comprovada foi a opção de edição exibida na interface. |
| Situação | **Falhou** |
| Evidência | [Cobertura complementar](../evidencias/cobertura-complementar-ct028-042-2026-12-07/README.md#ct-035) · [Rodada anterior](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-035) · [DEF-022 (#30)](https://github.com/marclod/teste-software-medagenda/issues/30) |
