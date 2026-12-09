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
| Resultado obtido | Execução automatizada em 07/12/2026 às 23:02 (`npx playwright test` em `tests/e2e`, Docker recriado com `--build` e seed aplicado; rodada com 44 testes, 40 passaram e 4 pulados do CT-053). `01-paciente-agenda-cancela.spec.js` passou nos 4 projetos (chromium-1280, firefox-1280, chromium-390, firefox-390): "Consulta agendada com sucesso." com situação Agendada e data dd/mm/aaaa no título; depois "Consulta cancelada.", situação Cancelada e botão de cancelar oculto ✔. |
| Situação | **Passou** |
| Evidência | [ct-e2e-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-e2e-rodada.png) e [junit-e2e.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e.xml) |
