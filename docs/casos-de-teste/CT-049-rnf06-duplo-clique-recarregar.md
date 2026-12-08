# CT-049 · Duplo clique e recarregar não duplicam a consulta

| Campo | Registro |
|---|---|
| ID | CT-049 |
| Requisito | RNF06 |
| Título | Não criar consulta repetida com duplo clique ou recarregando a página |
| Técnica | Suposição de erro |
| Pré-condições | MedAgenda com seed aplicado; logado como `joana.lima@medagenda.dev`; paciente `QA` novo, sem consultas. |
| Passos / entrada | 1. Em Agendar consulta, escolher o paciente, a Dra. Helena Costa, o próximo dia útil e um horário livre.<br>2. Dar duplo clique em **Confirmar agendamento**.<br>3. Na tela da consulta criada, apertar F5.<br>4. Abrir Consultas e filtrar pelo paciente. |
| Resultado esperado | Só uma consulta criada para o paciente naquele horário. |
| Resultado obtido | Execução manual em 07/12/2026 às 23:13 (Firefox, perfil Secretária). Paciente `QA Duplo Clique` agendado com a Dra. Helena Costa em 08/12/2026 às 10:30. O duplo clique em **Confirmar agendamento** abriu uma única consulta; após o F5 a tela continuou na mesma consulta. Na Agenda (08/12/2026, Dra. Helena Costa) o paciente aparece **uma única vez** ✔. Durante a conferência, a Agenda exibiu a consulta às `13:30` em vez de `10:30` (UTC), registrado à parte no DEF-033. |
| Situação | **Passou** |
| Evidência | [ct-049-1-duplo-clique.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-049-1-duplo-clique.png), [ct-049-2-depois-f5.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-049-2-depois-f5.png) e [ct-049-3-lista.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-049-3-lista.png) · defeito encontrado na conferência: [issue DEF-033](https://github.com/marclod/teste-software-medagenda/issues/57) |
