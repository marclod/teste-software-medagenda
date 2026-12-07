# CT-036 — Escopo de consultas e fichas por perfil

| Campo | Registro |
|---|---|
| ID | CT-036 |
| Requisito | Matriz de permissões 2.1 (visibilidade de consultas e fichas) e RNF02 (privacidade). |
| Título | Verificar o escopo dos dados apresentados às sessões de paciente e médico. |
| Técnica | Tabela de decisão por perfil e vínculo com o registro. |
| Pré-condições | MedAgenda local com seed. Duas fichas de pacientes fictícios vinculadas a contas distintas e dois médicos fictícios. Cada paciente tem consulta com um médico diferente. Entre com uma sessão independente de cada perfil. |
| Passos e entrada | Execute os fluxos regulares de listagem, ficha e detalhe com cada sessão fictícia. Confira a lista vazia para a sessão sem consultas e o HTTP 401 sem sessão. Revise se a identidade autenticada determina obrigatoriamente o escopo da listagem. |
| Resultado esperado | Cada paciente recebe a própria ficha e as consultas associadas ao seu cadastro. Cada médico vê suas consultas e os dados das fichas vinculadas aos seus pacientes, conforme a matriz. As respostas respeitam o escopo da sessão. |
| Resultado obtido | Sete testes de controle passaram. Quatro sessões fictícias receberam os registros de seus vínculos no fluxo normal. A sessão sem consultas recebeu lista vazia com e sem filtro de data. A API retornou HTTP 401 nas verificações sem sessão. A revisão estática apontou que a aplicação do vínculo autenticado à listagem do paciente fica sob uma condição adicional. A hipótese de acesso entre contas da seção C.1 permanece sem confirmação dinâmica. |
| Situação | **Bloqueado** |
| Evidência | [Revisão de titularidade e controles](../evidencias/cobertura-complementar-ct028-042-2026-12-07/ct-036-revisao-titularidade.md) · [JUnit com sete verificações](../evidencias/cobertura-complementar-ct028-042-2026-12-07/relatorios/jest-api-ct036-controles.xml) |

| Perfil usado | Registros que devem aparecer |
|---|---|
| Paciente A | A própria ficha e as consultas do paciente A. |
| Paciente B | A própria ficha e as consultas do paciente B. |
| Médico A | Consultas do médico A e ficha do paciente associado à consulta usada no teste. |
| Médico B | Consultas do médico B e ficha do paciente associado à consulta usada no teste. |

Registre o resultado por sessão e a referência da evidência. O [teste existente de listagem no escopo do perfil](../../tests/api/permissoes.test.cjs) cobre a listagem normal.
