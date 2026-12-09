# CT-053 · E2E 3: médico atende e emite receita

| Campo | Registro |
|---|---|
| ID | CT-053 |
| Requisito | RF08, RF09 (RN11, RN13, RN14) |
| Título | Médico inicia o atendimento, registra o prontuário, finaliza e baixa a receita |
| Técnica | Transição de estados (Confirmada → Em atendimento → Realizada) |
| Pré-condições | MedAgenda no ar. O teste cria e confirma a própria consulta de hoje com a Dra. Helena Costa, no primeiro horário livre. Se não sobrar horário livre no dia, o teste é pulado com aviso (pela RN11, o atendimento só pode começar no dia da consulta). |
| Passos / entrada | `specs/03-medico-atende-receita.spec.js`:<br>1. Abrir uma consulta confirmada de hoje e iniciar o atendimento.<br>2. Prontuário: queixa "Dor de garganta há 3 dias", diagnóstico "Faringite aguda", medicamento "Amoxicilina 500 mg", posologia "1 comprimido de 8 em 8 horas por 7 dias".<br>3. Finalizar e baixar **Receita (PDF)**. |
| Resultado esperado | Situações **Em atendimento** e depois **Realizada**; arquivo `receita.pdf` válido (começa com `%PDF`). |
| Resultado obtido | Na rodada das 23h02 de 07/12/2026 o teste foi pulado porque já não havia horário livre para a Dra. Helena Costa naquele dia. Reexecutado em 08/12/2026 às 00h36 (`npx playwright test specs/03-medico-atende-receita.spec.js`), passou nas 4 combinações (4 de 4): o atendimento foi aberto, o prontuário salvo, a consulta encerrada e o arquivo da receita baixado como PDF válido. |
| Situação | **Passou** |
| Evidência | [ct-053-medico-rodada.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-053-medico-rodada.png), [junit-e2e-ct053.xml](../evidencias/rodada-ct043-057-2026-12-07/relatorios/junit-e2e-ct053.xml) e [ct-053-receita.pdf](../evidencias/rodada-ct043-057-2026-12-07/pdfs/ct-053-receita.pdf) |
