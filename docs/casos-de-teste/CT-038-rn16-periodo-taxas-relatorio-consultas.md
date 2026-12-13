# CT-038 · Conferir dias extremos e taxas do relatório de consultas

| Campo | Registro |
|---|---|
| ID | CT-038 |
| Requisito | RN16 e RF15 |
| Título | Conferir dias extremos e taxas do relatório de consultas |
| Técnica | Análise de valor limite e comparação com massa de referência |
| Pré-condições | Massa fictícia com consultas nos dois extremos e fora do período. Dentro do período, inclua realizadas, faltas, canceladas e pelo menos uma consulta em outro estado. |
| Passos / entrada | Filtre na tela e na API com o mesmo período e médico. Compare as consultas com a massa e os totais por situação e médico. Calcule as taxas esperadas e confira o PDF exportado, quando disponível. |
| Resultado esperado | Inclui os dias inicial e final e exclui o que estiver fora. Taxa de faltas é faltas divididas por realizadas mais faltas. Taxa de cancelamento é canceladas divididas pelo total do período. |
| Resultado obtido | 07/12/2026. Na API, o filtro de período omitiu a consulta do dia final. A taxa de faltas devolvida foi 11,54%, com 14,46% esperados na primeira rodada. As duas divergências reapareceram no reteste. A exportação pela interface gerou o PDF. |
| Situação | **Falhou** |
| Evidência | [Rodada local](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-038) · [DEF-015 (#23)](https://github.com/marclod/teste-software-medagenda/issues/23) · [DEF-016 (#24)](https://github.com/marclod/teste-software-medagenda/issues/24) |
