# CT-034 · Acessar relatórios de consultas e financeiro por perfil

| Campo | Registro |
|---|---|
| ID | CT-034 |
| Requisito | Matriz 2.1, linhas 12 e 13, e RF15 |
| Título | Acessar relatórios de consultas e financeiro por perfil |
| Técnica | Tabela de decisão |
| Pré-condições | Período com registros fictícios de mais de um médico. Tenha uma sessão para cada perfil. |
| Passos / entrada | Confira acesso ao menu Relatórios, as abas disponíveis e o escopo dos resultados. Compare os acessos normais da API ao relatório de consultas e ao financeiro. Nas operações autorizadas, confira se o filtro e a exportação aparecem. |
| Resultado esperado | Administrador e secretária veem consultas de todos os médicos. Médico vê somente as próprias. Paciente não acessa relatórios. Financeiro é exclusivo do administrador. A interface exibe somente as opções permitidas e a API recusa as demais. |
| Resultado obtido | 07/12/2026. Na API, os perfis receberam os acessos esperados. Na interface, a aba Financeiro ficou visível para a secretária e o médico na rodada e na confirmação. O acesso previsto do administrador e a ausência de Relatórios no menu do paciente passaram. |
| Situação | **Falhou** |
| Evidência | [Rodada local](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-034) · [DEF-019 (#27)](https://github.com/marclod/teste-software-medagenda/issues/27) |
