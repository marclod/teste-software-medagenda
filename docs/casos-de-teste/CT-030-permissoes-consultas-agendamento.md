# CT-030 · Listar e agendar consultas por perfil

| Campo | Registro |
|---|---|
| ID | CT-030 |
| Requisito | Matriz 2.1, linhas 5 e 6 |
| Título | Listar e agendar consultas por perfil |
| Técnica | Tabela de decisão |
| Pré-condições | Contas fictícias dos quatro perfis, consultas vinculadas a médicos e pacientes distintos e horários livres futuros. Use horários diferentes em cada agendamento. |
| Passos / entrada | Compare a agenda exibida e a listagem da API com a massa conhecida. Verifique a disponibilidade do agendamento por perfil. Use um horário válido e confirme na agenda ou em Minhas consultas os dados persistidos, incluindo data e hora. |
| Resultado esperado | Administrador e secretária veem todas as consultas e podem atender à agenda de qualquer paciente. Médico vê apenas suas consultas e não agenda. Paciente vê suas consultas e agenda apenas para si. |
| Resultado obtido | 07/12/2026. O administrador viu na agenda consultas de dois médicos distintos e concluiu o agendamento pelo horário escolhido. O médico e o paciente viram suas consultas na interface. O médico não recebeu a opção de agendar. A rodada anterior já havia validado a recepção, o agendamento do paciente e as operações da API. As verificações de horário aguardaram o carregamento da data selecionada. |
| Situação | **Passou** |
| Evidência | [Cobertura complementar](../evidencias/cobertura-complementar-ct028-042-2026-12-07/README.md#ct-030) · [Rodada anterior](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-030) |
