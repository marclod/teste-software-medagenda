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
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI] |
