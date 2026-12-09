# CT-051 · E2E 1: paciente agenda e cancela

| Campo | Registro |
|---|---|
| ID | CT-051 |
| Requisito | RF06, RF07 (RN12, RN19) |
| Título | Paciente agenda pelo portal e cancela com motivo |
| Técnica | Transição de estados (Agendada → Cancelada pelo paciente) |
| Pré-condições | MedAgenda com seed aplicado; conta `luiza.costa@email.dev`. |
| Passos / entrada | `specs/01-paciente-agenda-cancela.spec.js`:<br>1. Entrar como paciente e abrir Agendar consulta.<br>2. Escolher a Dra. Helena Costa, 2 dias úteis à frente e o primeiro horário livre.<br>3. Confirmar e conferir data e hora no título da consulta.<br>4. Cancelar com o motivo "Imprevisto no trabalho". |
| Resultado esperado | "Consulta agendada com sucesso." e situação **Agendada**; data no formato dd/mm/aaaa; depois "Consulta cancelada.", situação **Cancelada** e o botão de cancelar some. |
| Resultado obtido | Rodada automatizada em 07/12/2026 às 23h02 (`npx playwright test` em `tests/e2e`, após recriar o Docker e aplicar o seed; 44 testes no total, 40 aprovados e 4 pulados do CT-053). O fluxo da paciente passou no Chromium e no Firefox, tanto em 1280 px quanto em 390 px: o agendamento foi criado com a data formatada em dd/mm/aaaa e, após informar o motivo, o status mudou para Cancelada sem exibir mais a opção de cancelar. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
