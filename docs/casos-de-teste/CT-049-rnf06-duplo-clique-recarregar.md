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
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [link em `docs/evidencias/` após execução] |
