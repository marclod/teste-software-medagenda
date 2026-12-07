# CT-053 · E2E 3: médico atende e emite receita

| Campo | Registro |
|---|---|
| ID | CT-053 |
| Requisito | RF08, RF09 (RN11, RN13, RN14) |
| Título | Médico inicia o atendimento, registra o prontuário, finaliza e baixa a receita |
| Técnica | Teste E2E automatizado |
| Pré-condições | Dia útil; seed aplicado no mesmo dia (cria consultas **Confirmadas** de hoje para a Dra. Helena); conta `helena.costa@medagenda.dev`. Fora disso o teste é pulado com aviso, porque a RN11 só permite iniciar no dia da consulta. |
| Passos / entrada | `specs/03-medico-atende-receita.spec.js`:<br>1. Abrir uma consulta confirmada de hoje e iniciar o atendimento.<br>2. Prontuário: queixa "Dor de garganta há 3 dias", diagnóstico "Faringite aguda", medicamento "Amoxicilina 500 mg", posologia "1 comprimido de 8 em 8 horas por 7 dias".<br>3. Finalizar e baixar **Receita (PDF)**. |
| Resultado esperado | Situações **Em atendimento** e depois **Realizada**; arquivo `receita.pdf` válido (começa com `%PDF`). |
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [relatório do Playwright no CI, com a receita anexada] |
