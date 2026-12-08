# Cobertura complementar dos CT-028 a CT-042

Rodada de 07/12/2026, iniciada às 15h18 (America/Sao_Paulo). Dados fictícios em instância Docker isolada no Windows 11 Pro. Playwright com Brave e viewport de 1280 px. Jest e Supertest para a API.

As evidências anteriores continuam no [relatório da rodada inicial](../rodada-ct028-042-2026-12-07/README.md).

## Resultados da rodada

- [Jest da API](relatorios/jest-api-cobertura-final.xml) — 4 verificações passaram.
- [Playwright complementar](relatorios/junit-e2e-cobertura-final.xml) — 19 verificações passaram e 2 falharam.
- [Confirmação do Playwright](relatorios/junit-e2e-confirmacao-cobertura.xml) — 1 verificação passou e 3 falharam. As duas divergências de interface reapareceram. O limite de 23h59 também divergiu.

| Caso | Estado | Issue |
|---|---|---|
| [CT-028](#ct-028) | Falhou | [DEF-021 (#29)](https://github.com/marclod/teste-software-medagenda/issues/29) |
| [CT-029](#ct-029) | Passou | — |
| [CT-030](#ct-030) | Passou | — |
| [CT-031](#ct-031) | Falhou | [DEF-023 (#31)](https://github.com/marclod/teste-software-medagenda/issues/31) |
| [CT-033](#ct-033) | Passou | — |
| [CT-035](#ct-035) | Falhou | [DEF-022 (#30)](https://github.com/marclod/teste-software-medagenda/issues/30) |
| [CT-036](#ct-036) | Bloqueado | — |
| [CT-037](#ct-037) | Passou | — |

### CT-028

**Falhou.** O administrador criou contas de médico e paciente e redefiniu a senha de uma conta fictícia. A recepção recebeu na interface uma opção de criação de conta, apesar da restrição da matriz. A opção ficou visível na execução e no reteste.

Resultado da interface, com evidência da opção exibida.

Issue: [DEF-021 (#29)](https://github.com/marclod/teste-software-medagenda/issues/29).

[ct-028-cadastro-paciente](prints/ct-028-cadastro-paciente.png) · [ct-028-cadastro-medico](prints/ct-028-cadastro-medico.png) · [ct-028-opcoes-na-ficha-recepcao](prints/ct-028-opcoes-na-ficha-recepcao.png) · [ct-028-senha-redefinida](prints/ct-028-senha-redefinida.png).

### CT-029

**Passou.** O médico viu apenas a ficha fictícia vinculada ao seu atendimento e abriu a ficha em modo de leitura. O paciente conferiu a própria ficha em Meu perfil. A rodada anterior já havia validado cadastro e edição por administrador e recepção e as permissões da API.

Foram usados vínculos e fichas fictícios independentes.

[ct-029-ficha-propria-paciente](prints/ct-029-ficha-propria-paciente.png) · [ct-029-ficha-vinculada-medico](prints/ct-029-ficha-vinculada-medico.png).

### CT-030

**Passou.** O administrador viu na agenda consultas de dois médicos distintos e concluiu o agendamento pelo horário escolhido. O médico e o paciente viram suas consultas na interface. O médico não recebeu a opção de agendar. A rodada anterior já havia validado a recepção, o agendamento do paciente e as operações da API.

As verificações de horário aguardaram o carregamento da data selecionada.

[ct-030-admin-agenda-multiplos-medicos](prints/ct-030-admin-agenda-multiplos-medicos.png) · [ct-030-admin-agendamento](prints/ct-030-admin-agendamento.png) · [ct-030-medico-agenda-propria](prints/ct-030-medico-agenda-propria.png) · [ct-030-paciente-minhas-consultas](prints/ct-030-paciente-minhas-consultas.png).

### CT-031

**Falhou.** Administrador e recepção confirmaram, cancelaram e registraram falta após o horário. O paciente não recebeu controles de confirmação ou falta. Seu cancelamento com 24h01 passou. Com aproximadamente 23h59, o sistema também aceitou a ação com HTTP 200 e situação Cancelada, quando deveria retornar HTTP 422 e preservar Agendada.

As consultas usadas no limite e nos controles eram fictícias e independentes.

Issue: [DEF-023 (#31)](https://github.com/marclod/teste-software-medagenda/issues/31).

[ct-031-admin-cancelou](prints/ct-031-admin-cancelou.png) · [ct-031-admin-confirmou](prints/ct-031-admin-confirmou.png) · [ct-031-admin-registrou-falta](prints/ct-031-admin-registrou-falta.png) · [ct-031-medico-sem-controles](prints/ct-031-medico-sem-controles.png) · [ct-031-paciente-cancelou](prints/ct-031-paciente-cancelou.png) · [ct-031-paciente-prazo-recusa](prints/ct-031-paciente-prazo-recusa.png) · [ct-031-secretaria-cancelou](prints/ct-031-secretaria-cancelou.png) · [ct-031-secretaria-confirmou](prints/ct-031-secretaria-confirmou.png) · [ct-031-secretaria-registrou-falta](prints/ct-031-secretaria-registrou-falta.png) · [ct-031-limite-24h01](prints/ct-031-limite-24h01.png) · [ct-031-limite-23h59](prints/ct-031-limite-23h59.png).

### CT-033

**Passou.** Administrador, médico e paciente baixaram receita e atestado esperados em consultas dentro do próprio escopo de cada sessão, pela interface e pela API. A API retornou HTTP 403 para a recepção e a interface não ofereceu os PDFs a esse perfil. O comprovante já havia passado na rodada anterior.

Os downloads foram conferidos pelo tipo de conteúdo e pela assinatura PDF.

[ct-033-admin](prints/ct-033-admin.png) · [ct-033-secretaria](prints/ct-033-secretaria.png) · [ct-033-paciente](prints/ct-033-paciente.png) · [ct-033-medico](prints/ct-033-medico.png).

### CT-035

**Falhou.** Os quatro perfis alteraram e conferiram o próprio nome, telefone e senha. Na sessão médica, o campo de valor da consulta apareceu editável na primeira execução e na confirmação, embora a matriz atribua essa edição ao administrador.

A divergência comprovada foi a opção de edição exibida na interface.

Issue: [DEF-022 (#30)](https://github.com/marclod/teste-software-medagenda/issues/30).

[ct-035-campos-profissionais](prints/ct-035-campos-profissionais.png) · [ct-035-perfil-admin](prints/ct-035-perfil-admin.png) · [ct-035-perfil-medico](prints/ct-035-perfil-medico.png) · [ct-035-perfil-secretaria](prints/ct-035-perfil-secretaria.png) · [ct-035-perfil-paciente](prints/ct-035-perfil-paciente.png).

### CT-036

**Bloqueado.** Sete testes de controle passaram. Quatro sessões fictícias receberam os registros de seus vínculos no fluxo normal. A sessão sem consultas recebeu lista vazia com e sem filtro de data. A API retornou HTTP 401 nas verificações sem sessão. A revisão estática apontou que a aplicação do vínculo autenticado à listagem do paciente fica sob uma condição adicional. Nessa rodada, ficou pendente a verificação de acesso às consultas de outro paciente. O resultado da execução posterior está no [CT-036](../../casos-de-teste/CT-036-escopo-de-dados-por-perfil.md).

[Revisão de titularidade](ct-036-revisao-titularidade.md) · [JUnit com sete verificações](relatorios/jest-api-ct036-controles.xml).

### CT-037

**Passou.** Em consulta realizada, a receita ficou indisponível sem prescrição e o atestado ficou indisponível sem dias, inclusive quando faltavam ambos os conteúdos. A API retornou HTTP 404 e a interface informou a indisponibilidade. Os controles com dados válidos geraram PDF e o comprovante continuou disponível.

Os campos de identificação e demais verificações de conteúdo já constavam na primeira rodada.

[ct-037-sem-prescricao-receita](prints/ct-037-sem-prescricao-receita.png) · [ct-037-sem-ambos-atestado](prints/ct-037-sem-ambos-atestado.png) · [ct-037-sem-ambos-receita](prints/ct-037-sem-ambos-receita.png) · [ct-037-sem-dias-atestado](prints/ct-037-sem-dias-atestado.png).
