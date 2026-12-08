# CT-062 — Consulta Confirmada no relatório financeiro

| Campo | Registro |
|---|---|
| ID | CT-062 |
| Requisito | RN17, RF15 |
| Título | Consulta Confirmada fica fora do relatório financeiro |
| Técnica | Partição de equivalência por situação da consulta |
| Pré-condições | Ambiente local após o seed, conta de Administrador e período sem consultas. Disponibilidade de agenda para criar uma consulta fictícia de R$ 200,00 no intervalo. |
| Passos / entrada | 1. Aplique o período com todos os médicos nas abas Consultas e Financeiro e verifique que ambos estão zerados.<br>2. Agende uma única consulta fictícia no intervalo para um médico com horário disponível e deixe a consulta como Confirmada.<br>3. Reaplique os filtros. Confira a situação no relatório de consultas e os três indicadores no Financeiro. Exporte o PDF Financeiro e compare com a tela. |
| Resultado esperado | Consultas mostra 1 Confirmada e 0 Realizadas. Atendimentos, receita e ticket médio ficam zerados na tela e no PDF Financeiro, conforme a RN17. |
| Resultado obtido | Na interface em 08/12/2026, às 18:33, filtrei 01/03 a 02/03/2027 com todos os médicos. Consultas mostrou 1 Confirmada, da Dra. Helena Costa, e 0 Realizadas. Financeiro informou 1 atendimento, receita de R$ 200,00 e ticket médio de R$ 200,00. O PDF repetiu os três valores. |
| Situação | **Falhou** |
| Evidência | [consulta confirmada](../evidencias/se-02-relatorios-e-pdfs-2026-12-08/25-controle-consulta-confirmada.png) · [relatório de consultas](../evidencias/se-02-relatorios-e-pdfs-2026-12-08/26-consultas-uma-confirmada.png) · [financeiro na tela](../evidencias/se-02-relatorios-e-pdfs-2026-12-08/27-financeiro-uma-confirmada.png) · [PDF financeiro](../evidencias/se-02-relatorios-e-pdfs-2026-12-08/27-financeiro-uma-confirmada.pdf) · [SE-02](../exploratorios/sessao-02-relatorios-e-pdfs.md) · [DEF-017 (#25)](https://github.com/marclod/teste-software-medagenda/issues/25) |
