# CT-051 · E2E 1: paciente agenda e cancela

| Campo | Registro |
|---|---|
| ID | CT-051 |
| Requisito | RF06, RF07 (RN12, RN19) |
| Título | Paciente agenda pelo portal e cancela com motivo |
| Técnica | Teste E2E automatizado |
| Pré-condições | MedAgenda com seed aplicado; conta `luiza.costa@email.dev`. |
| Passos / entrada | `specs/01-paciente-agenda-cancela.spec.js`:<br>1. Entrar como paciente e abrir Agendar consulta.<br>2. Escolher a Dra. Helena Costa, 2 dias úteis à frente e o primeiro horário livre.<br>3. Confirmar e conferir data e hora no título da consulta.<br>4. Cancelar com o motivo "Imprevisto no trabalho". |
| Resultado esperado | "Consulta agendada com sucesso." e situação **Agendada**; data no formato dd/mm/aaaa; depois "Consulta cancelada.", situação **Cancelada** e o botão de cancelar some. |
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI] |
