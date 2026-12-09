# CT-017 · Transições válidas do ciclo de vida da consulta

| Campo | Registro |
|---|---|
| ID | CT-017 |
| Requisito | RN11 |
| Título | Executar o ciclo completo válido (Agendada: Confirmada: Em atendimento: Realizada) e transições para Cancelada e Faltou |
| Técnica | Transição de estados (caminhos válidos) |
| Pré-condições | MedAgenda com seed aplicado em dia útil; contas `joana.lima@medagenda.dev` e `helena.costa@medagenda.dev` disponíveis. |
| Passos / entrada | 1. Com joana.lima, confirmar uma consulta AGENDADA de hoje da Dra. Helena (`PATCH /api/consultas/:id/confirmar`).<br>2. Com helena.costa, iniciar o atendimento (`PATCH /api/consultas/:id/iniciar`), registrar prontuário com diagnóstico (`PUT /api/consultas/:id/prontuario`) e finalizar (`PATCH /api/consultas/:id/finalizar`).<br>3. Com joana.lima, cancelar uma consulta AGENDADA e outra CONFIRMADA (com motivo).<br>4. Com joana.lima, registrar falta (`PATCH /api/consultas/:id/falta`) em consulta AGENDADA ou CONFIRMADA cujo horário já passou. |
| Resultado esperado | Todas as transições válidas retornam HTTP 200 e atualizam o status exatamente conforme o diagrama da RN11 (CONFIRMADA, EM_ATENDIMENTO, REALIZADA, CANCELADA, FALTOU). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): Consulta de hoje (6b16b648e4403477877047b0): confirmar 200: iniciar 200: prontuário 200: finalizar 200 (REALIZADA); cancelar AGENDADA: 200 (CANCELADA).<br>Complemento em 09/12/2026 (seed às 17:33, API, `joana.lima`): 3) confirmar uma AGENDADA às 17:33:55: 200 (CONFIRMADA), e cancelar essa CONFIRMADA com motivo às 17:33:56: 200 (CANCELADA, motivo gravado) ✔; 4) consulta agendada para as 17:40 de hoje, falta antes do horário às 17:33:56: 422 (controle), falta às 17:40:05: 200 (FALTOU) ✔. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [ct017-complemento-2026-12-09.md](../evidencias/ct017-complemento-2026-12-09.md) |

## RN11 - Diagrama de Transição de Estados da Consulta

```mermaid
stateDiagram-v2
  [*] --> Agendada : Agendamento (RF05/RF06)
  Agendada --> Confirmada : Confirmar (Recepção/Admin)
  Agendada --> Cancelada : Cancelar (Recepção/Admin/Paciente RN12)
  Agendada --> Faltou : Registrar falta (Recepção/Admin, após horário)
  Confirmada --> Em_atendimento : Iniciar atendimento (Médico da consulta, no dia)
  Confirmada --> Cancelada : Cancelar (Recepção/Admin/Paciente RN12)
  Confirmada --> Faltou : Registrar falta (Recepção/Admin, após horário)
  Em_atendimento --> Realizada : Finalizar (Médico, exige prontuário c/ diagnóstico)
  Realizada --> [*] : Estado final
  Cancelada --> [*] : Estado final
  Faltou --> [*] : Estado final
```
