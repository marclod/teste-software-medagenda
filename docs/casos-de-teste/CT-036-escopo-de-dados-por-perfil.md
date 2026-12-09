# CT-036 — Escopo de consultas e fichas por perfil

| Campo | Registro |
|---|---|
| ID | CT-036 |
| Requisito | Matriz de permissões 2.1 (visibilidade de consultas e fichas) e RNF02 (privacidade). |
| Título | Verificar o escopo dos dados apresentados às sessões de paciente e médico. |
| Técnica | Tabela de decisão por perfil e vínculo com o registro. |
| Pré-condições | MedAgenda local com seed. Duas fichas de pacientes fictícios vinculadas a contas distintas e dois médicos fictícios. Cada paciente tem consulta com um médico diferente. Entre com uma sessão independente de cada perfil. |
| Passos / entrada | Execute os fluxos regulares de listagem, ficha e detalhe com cada sessão fictícia. Confira a lista vazia para a sessão sem consultas e o HTTP 401 sem sessão. Revise se a identidade autenticada determina obrigatoriamente o escopo da listagem. |
| Resultado esperado | Cada paciente recebe a própria ficha e as consultas associadas ao seu cadastro. Cada médico vê suas consultas e os dados das fichas vinculadas aos seus pacientes, conforme a matriz. As respostas respeitam o escopo da sessão. |
| Resultado obtido | Sete testes de controle passaram no fluxo normal (listagem sem filtro, lista vazia e HTTP 401 sem sessão), bem como o bloqueio `403` no detalhe por ID de consulta de outro paciente/médico. Na confirmação dinâmica da hipótese C.1 #11 (3 rodadas pós-seed em `07/12/2026` às `10:41`, `18:45` e `22:31`), enviando `GET /api/consultas?pacienteId=<ID de Carlos Lima>` com o token de `ana.souza@email.dev`, a API retornou **HTTP `200` com todas as consultas de Carlos Eduardo Lima** (22 a 25 registros, expondo CPF, data de nascimento, telefone, convênio, alergias, médico e valor — frequência **`3 de 3`**), caracterizando vazamento crítico de dados (LGPD / Risco R01). |
| Situação | **Falhou** |
| Evidência | [Confirmação dinâmica ao vivo (3 de 3)](../evidencias/ct036-vazamento-pacienteId.md) · [Revisão de titularidade e controles](../evidencias/cobertura-complementar-ct028-042-2026-12-07/ct-036-revisao-titularidade.md) · [JUnit com sete verificações](../evidencias/cobertura-complementar-ct028-042-2026-12-07/relatorios/jest-api-ct036-controles.xml) · issue `DEF-032` |

| Perfil usado | Registros que devem aparecer |
|---|---|
| Paciente A | A própria ficha e as consultas do paciente A. |
| Paciente B | A própria ficha e as consultas do paciente B. |
| Médico A | Consultas do médico A e ficha do paciente associado à consulta usada no teste. |
| Médico B | Consultas do médico B e ficha do paciente associado à consulta usada no teste. |

Registre o resultado por sessão e a referência da evidência. O [teste existente de listagem no escopo do perfil](../../tests/api/permissoes.test.cjs) cobre a listagem normal.
