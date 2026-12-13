# CT-028 · Permissões de gestão de contas

| Campo | Registro |
|---|---|
| ID | CT-028 |
| Requisito | Matriz de permissões, seção 2.1, linhas 1 e 2. |
| Título | Verificar as permissões de gestão de contas nos quatro perfis. |
| Técnica | Tabela de decisão por perfil autenticado e operação. |
| Pré-condições | MedAgenda local com seed aplicado. Uma sessão separada para cada perfil: administrador, secretária, médico e paciente. Use contas de teste distintas das contas usadas para entrar. Para criar uma conta de paciente, tenha uma ficha fictícia sem conta vinculada. |
| Passos / entrada | Execute a tabela abaixo pela interface e pela API, com dados válidos e fictícios. |
| Resultado esperado | Somente o administrador pode criar, editar, desativar, reativar e redefinir a senha das contas. As demais sessões não têm acesso à gestão de contas na interface. Na API, a operação deve retornar HTTP `403` e preservar os dados da conta. |
| Resultado obtido | 07/12/2026. O administrador criou contas de médico e paciente e redefiniu a senha de uma conta fictícia. A recepção recebeu na interface uma opção de criação de conta, apesar da restrição da matriz. A opção ficou visível na execução e no reteste. Resultado da interface, com evidência da opção exibida. |
| Situação | **Falhou** |
| Evidência | [Cobertura complementar](../evidencias/cobertura-complementar-ct028-042-2026-12-07/README.md#ct-028) · [Rodada anterior](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-028) · [DEF-021 (#29)](https://github.com/marclod/teste-software-medagenda/issues/29) |

## Tabela de decisão

| Operação | Administrador | Secretária | Médico | Paciente |
|---|---|---|---|---|
| Criar conta de médico, secretária ou paciente | Permitido | Negado | Negado | Negado |
| Editar o nome de uma conta de teste | Permitido | Negado | Negado | Negado |
| Desativar uma conta ativa | Permitido | Negado | Negado | Negado |
| Reativar uma conta inativa | Permitido | Negado | Negado | Negado |
| Redefinir a senha de uma conta de teste | Permitido | Negado | Negado | Negado |

## Execução

1. Separe a massa para cada canal. Use e-mails fictícios únicos nas três variações de cadastro. Para edição e redefinição, use contas ativas. Para desativação e reativação, prepare contas com o estado inicial correspondente.
2. Na interface, entre como administrador e abra **Usuários**. Crie uma conta de cada tipo previsto na tabela, edite o nome de uma conta e confira o novo valor na lista. Confira os estados **Inativa** e **Ativa** após desativar e reativar. Redefina a senha de uma conta fictícia ativa e confirme, em outra sessão, que a nova senha funciona.
3. Na interface, entre separadamente como secretária, médico e paciente. Confira se o menu de gestão **Usuários** está indisponível em cada perfil. Registre o que foi exibido para cada sessão.
4. Na API, percorra a tabela com os quatro perfis autenticados. Use [os testes de permissões do Jest](../../tests/api/permissoes.test.cjs) como referência para as asserções existentes. Para o administrador, confira `201` na criação, `200` na edição e nas mudanças de estado e `204` na redefinição. Confira também a persistência de cada alteração. Para os demais perfis, confira `403` e valide com uma sessão administrativa que o estado permaneceu igual.
5. Registre por perfil e canal o resultado de cada variação. Anexe os prints da interface e os resultados da API ou do Jest. Registre o horário da rodada e vincule a issue correspondente se houver um desvio confirmado.
