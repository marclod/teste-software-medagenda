# CT-042 · Listar médicos ativos e horários livres por data

| Campo | Registro |
|---|---|
| ID | CT-042 |
| Requisito | RF04 |
| Título | Listar médicos ativos e horários livres por data |
| Técnica | Partição de equivalência por situação do médico e disponibilidade na data |
| Pré-condições | Médico de teste ativo com bloco de horários conhecido e outro desativado. Prepare uma data com janelas livres e uma data sem disponibilidade. |
| Passos / entrada | Abra Agendar consulta e confira o seletor de médicos. Selecione o médico ativo, mude a data e confira os horários exibidos. Verifique a listagem e os horários correspondentes pela API em sessão autorizada. |
| Resultado esperado | A listagem apresenta apenas médicos ativos. Os horários disponíveis pertencem ao médico e à data selecionados e respeitam a duração e os compromissos. Uma data sem disponibilidade não apresenta opções. |
| Resultado obtido | 07/12/2026. Na API, o médico ativo constou na lista e o desativado ficou de fora. Pela interface de recepção, o seletor apresentou apenas o médico ativo de teste. A data com agenda mostrou exatamente 09:00 e 09:30. A data sem agenda retornou lista vazia e exibiu a mensagem de indisponibilidade. |
| Situação | **Passou** |
| Evidência | [Rodada local](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-042) |
