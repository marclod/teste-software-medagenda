# Rodada local dos CT-028 a CT-042

Execução em 07/12/2026, a partir de aproximadamente 14h41 (America/Sao_Paulo). Windows 11 Pro, MedAgenda em um projeto Docker separado e massa fictícia inserida pelo seed. Brave pelo Playwright, Chromium em 1280 px. API verificada com Jest e Supertest.

Os estados abaixo registram a rodada inicial. A [rodada complementar](../cobertura-complementar-ct028-042-2026-12-07/README.md) traz os resultados atualizados dos casos que estavam pendentes.

## Relatórios da execução

- [Jest da rodada inicial](relatorios/jest-api.xml) — 79 aprovações e 5 falhas em 84 verificações.
- [Reteste da API](relatorios/jest-api-reteste.xml) — as cinco falhas reapareceram. O controle de 365 dias passou.
- [Playwright inicial](relatorios/junit-e2e.xml) — 14 aprovações e uma divergência no horário após seleção no portal.
- [Reteste do portal](relatorios/junit-e2e-reteste.xml) — seleção feita após o carregamento dos horários da data. Agendamento e cancelamento passaram com uma conta fictícia nova.
- [Playwright complementar](relatorios/junit-e2e-complemento.xml) — 7 verificações passaram. Três verificações de fluxo precisaram de ajustes no roteiro e duas mostraram a aba Financeiro nos perfis de recepção e médico.
- [Confirmação da interface](relatorios/junit-e2e-confirmacao.xml) — os três fluxos ajustados passaram. A aba Financeiro continuou visível na recepção e para o médico.
- [Confirmação da busca de fichas](relatorios/junit-e2e-busca-cpf.xml) — busca por nome aprovada como controle. Busca pelo CPF completo falhou com e sem pontuação.

Pendente indica que há linhas, perfis ou canais do caso a completar. O estado Falhou indica pelo menos um desvio confirmado. Os números dos relatórios contam verificações automatizadas.

## Defeitos registrados no GitHub

| Caso | Issues |
|---|---|
| CT-032 | [DEF-014 (#22)](https://github.com/marclod/teste-software-medagenda/issues/22) |
| CT-034 | [DEF-019 (#27)](https://github.com/marclod/teste-software-medagenda/issues/27) |
| CT-038 | [DEF-015 (#23)](https://github.com/marclod/teste-software-medagenda/issues/23) · [DEF-016 (#24)](https://github.com/marclod/teste-software-medagenda/issues/24) |
| CT-039 | [DEF-017 (#25)](https://github.com/marclod/teste-software-medagenda/issues/25) |
| CT-040 | [DEF-018 (#26)](https://github.com/marclod/teste-software-medagenda/issues/26) |
| CT-041 | [DEF-020 (#28)](https://github.com/marclod/teste-software-medagenda/issues/28) |

### CT-028

**Pendente.** API aprovada para gestão administrativa, com criação dos três tipos de conta. Na interface, a gestão ficou indisponível para secretária, médico e paciente, e o administrador criou conta de recepção, editou, desativou e reativou. Ficaram para outra rodada a redefinição de senha pela interface e as demais variações de cadastro por esse canal.

Falta completar na interface a redefinição de senha e a criação dos tipos médico e paciente.

Evidências: [ct-028-admin-cria](prints/ct-028-admin-cria.png) · [ct-028-admin-desativa](prints/ct-028-admin-desativa.png) · [ct-028-admin-reativa](prints/ct-028-admin-reativa.png) · [ct-028-recepcao](prints/ct-028-recepcao.png) · [ct-028-medico](prints/ct-028-medico.png) · [ct-028-paciente](prints/ct-028-paciente.png).

### CT-029

**Pendente.** API aprovou cadastro, edição e leitura no escopo previsto nas verificações existentes. Na interface, administrador e secretária cadastraram a ficha, alteraram o nome e reabriram com a alteração persistida no reteste.

Falta completar a conferência da interface para médico e paciente.

Evidências: [ct-029-ficha-admin](prints/ct-029-ficha-admin.png) · [ct-029-ficha-recepcao](prints/ct-029-ficha-recepcao.png).

### CT-030

**Pendente.** A API aprovou a listagem no escopo do perfil e o agendamento por perfil. Recepção e paciente agendaram pela interface. No reteste, o portal exibiu o horário selecionado após a lista da data terminar de carregar.

Faltam as variações restantes da interface por perfil.

Evidências: [ct-030-agendamento-portal](prints/ct-030-agendamento-portal.png).

### CT-031

**Pendente.** Na interface, a recepção confirmou uma consulta e o paciente cancelou a própria consulta no reteste. As asserções da API passaram para confirmação, cancelamento e tratamento de falta antes do horário.

Falta executar o registro válido de falta após o horário e completar a tabela de interface.

Evidências: [ct-031-cancelamento-portal](prints/ct-031-cancelamento-portal.png) · [ct-031-confirmacao-recepcao](prints/ct-031-confirmacao-recepcao.png).

### CT-032

**Falhou.** Na API, o teste de visibilidade do prontuário divergiu na sessão de recepção em duas rodadas. O fluxo do médico na interface concluiu atendimento e gerou receita.

Faltam as demais combinações da interface e a triagem de visibilidade pela equipe.

Evidências: [ct-032-atendimento-medico](prints/ct-032-atendimento-medico.png).

### CT-033

**Pendente.** A API conferiu a matriz do comprovante. Na interface, o administrador viu apenas o comprovante na consulta agendada e baixou os três PDFs previstos na consulta realizada com documentos disponíveis. O fluxo do médico também descarregou a receita.

Falta fechar a matriz por perfil para receita e atestado nos canais previstos.

Evidências: [ct-033-documentos](prints/ct-033-documentos.png).

### CT-034

**Falhou.** Na API, os perfis receberam os acessos esperados. Na interface, a aba Financeiro ficou visível para a secretária e o médico na rodada e na confirmação. O acesso previsto do administrador e a ausência de Relatórios no menu do paciente passaram.

Fica a triagem sobre a opção indevida da interface.

Evidências: [ct-034-financeiro-recepcao](prints/ct-034-financeiro-recepcao.png) · [ct-034-financeiro-medico](prints/ct-034-financeiro-medico.png).

### CT-035

**Pendente.** API aprovou as verificações de perfil e configuração médica selecionadas. Os quatro perfis abriram o próprio cadastro, notificações e assistente na interface e a aplicação retornou sucesso ao salvar os dados de perfil usados no teste.

Faltam as variações de atualização de todos os campos pela interface.

Evidências: [ct-035-assistente](prints/ct-035-assistente.png).

### CT-036

**Pendente.** Duas sessões de paciente e duas de médico retornaram as próprias consultas no fluxo normal da API. Os pacientes receberam suas fichas. Também foi aprovada a leitura normal de ficha no escopo de referência do médico.

A evidência desta rodada cobre o uso normal das sessões e dos vínculos autorizados.

### CT-037

**Pendente.** Jest verificou o texto dos três PDFs da consulta realizada, incluindo identificação, data e CRM conforme o tipo. Na consulta agendada, o comprovante foi gerado e receita e atestado foram recusados. O Playwright baixou também as três amostras no fluxo de administrador.

Faltam variações de consulta realizada sem prescrição ou sem dias de atestado, se previstas para a rodada.

Evidências: [ct-037-comprovante](pdfs/ct-037-comprovante.pdf) · [ct-037-receita](pdfs/ct-037-receita.pdf) · [ct-037-atestado](pdfs/ct-037-atestado.pdf).

### CT-038

**Falhou.** Na API, o filtro de período omitiu a consulta do dia final. A taxa de faltas devolvida foi 11,54%, com 14,46% esperados na primeira rodada. As duas divergências reapareceram no reteste. A exportação pela interface gerou o PDF.

As duas divergências seguem registradas individualmente.

Evidências: [ct-038-relatorio-consultas](prints/ct-038-relatorio-consultas.png) · [ct-038-relatorio-consultas](pdfs/ct-038-relatorio-consultas.pdf).

### CT-039

**Falhou.** Na API, uma consulta apenas agendada gerou 1 atendimento, receita de R$ 125,50 e ticket médio de R$ 125,50. O esperado era zero nos três indicadores. O desvio reapareceu no reteste. A exportação pela interface gerou o PDF.

A exportação disponível ainda transmite os números calculados pelo sistema.

Evidências: [ct-039-relatorio-financeiro](prints/ct-039-relatorio-financeiro.png) · [ct-039-relatorio-financeiro](pdfs/ct-039-relatorio-financeiro.pdf).

### CT-040

**Falhou.** A API aceitou 365 dias, como esperado. Também aceitou 366 dias com HTTP 200 nas duas rodadas, quando o esperado era HTTP 400. O controle automatizado de 367 dias recebeu HTTP 400.

O limite de 366 dias segue registrado para triagem.

### CT-041

**Falhou.** A recepção encontrou as duas fichas fictícias pelo nome. O CPF completo retornou lista vazia com pontuação e sem pontuação depois de a busca acabar. O teste inicial aceitava o resultado ainda visível da consulta anterior e foi substituído pela confirmação que espera cada resposta.

A busca por nome passou na confirmação. A busca por CPF completo falhou nas duas formas.

Evidências: [ct-041-cpf-com-mascara](prints/ct-041-cpf-com-mascara.png) · [ct-041-cpf-sem-mascara](prints/ct-041-cpf-sem-mascara.png).

### CT-042

**Passou.** Na API, o médico ativo constou na lista e o desativado ficou de fora. Pela interface de recepção, o seletor apresentou apenas o médico ativo de teste. A data com agenda mostrou exatamente 09:00 e 09:30. A data sem agenda retornou lista vazia e exibiu a mensagem de indisponibilidade.

Evidências: [Jest](relatorios/jest-api.xml) · [Playwright do CT-042](relatorios/junit-e2e-fechamento.xml) · [Horários disponíveis](prints/ct-042-grade-verificada.png) · [Dia sem agenda](prints/ct-042-dia-sem-agenda.png).
