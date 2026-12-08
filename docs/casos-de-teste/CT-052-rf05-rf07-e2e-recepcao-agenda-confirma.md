# CT-052 · E2E 2: recepção agenda e confirma

| Campo | Registro |
|---|---|
| ID | CT-052 |
| Requisito | RF05, RF07 (RN11) |
| Título | Recepção agenda em horário livre e por encaixe e confirma a consulta |
| Técnica | Teste E2E automatizado |
| Pré-condições | MedAgenda com seed aplicado; conta `joana.lima@medagenda.dev`; paciente `QA` criado pela API antes do teste. |
| Passos / entrada | `specs/02-recepcao-agenda-confirma.spec.js`:<br>1. Entrar como recepção e abrir Agendar consulta.<br>2. Buscar o paciente, escolher a Dra. Helena Costa, o próximo dia útil e o primeiro horário livre.<br>3. Confirmar o agendamento e depois clicar em **Confirmar**.<br>4. Repetir o agendamento usando o campo **Encaixe (horário manual)**. |
| Resultado esperado | "Consulta agendada com sucesso." e situação **Agendada**; depois "Consulta confirmada." e situação **Confirmada**. O encaixe também é aceito. |
| Resultado obtido | Execução automatizada em 07/12/2026 às 23:02 (`npx playwright test` em `tests/e2e`, Docker recriado com `--build` e seed aplicado; rodada com 44 testes, 40 passaram e 4 pulados do CT-053). `02-recepcao-agenda-confirma.spec.js` passou nos 4 projetos nos dois testes (horário livre e encaixe com horário digitado), 8 de 8: agendamento com situação Agendada e confirmação com "Consulta confirmada." e situação Confirmada ✔. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
