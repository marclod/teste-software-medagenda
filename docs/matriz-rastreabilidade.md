# Matriz de rastreabilidade e resultados consolidados: MedAgenda

- Responsável: Marcleidson José Fernandes de Oliveira (M)
- Data de consolidação: 09/12/2026
- Cobertura alcançada: 100% dos Requisitos Funcionais (RF01–RF15), Regras de Negócio (RN01–RN19), Requisitos Não Funcionais (RNF01–RNF07) e todas as 16 linhas da Matriz de Permissões (seção 2.1) + escopo/titularidade de dados.

## Resumo geral da execução

| Indicador | Quantidade | Percentual |
|---|---:|---:|
| Casos de teste projetados (CT-001 a CT-065) | 65 | 100,0% |
| Casos executados | 65 | 100,0% |
| Aprovados (Passou) | 25 | 38,5% |
| Reprovados (Falhou) | 40 | 61,5% |
| Bloqueados / Pendentes | 0 | 0,0% |
| Sessões exploratórias executadas | 2 (SE-01, SE-02) | 100,0% |
| Defeitos confirmados em aberto (DEF-001 a DEF-037) | 37 | - |

## 1. Matriz de rastreabilidade: requisitos funcionais (RF01 a RF15)

| ID | Requisito funcional (resumo) | Casos de teste (CT-xxx) | Cobertura | Situação consolidada | Defeitos (DEF-xxx) |
|---|---|---| --- |---|---|
| RF01 | Login com e-mail/senha e logout | [CT-001](casos-de-teste/CT-001-rn04-conta-inativa.md), [CT-003](casos-de-teste/CT-003-rn02-email-unico-maiusculas.md), [CT-056](casos-de-teste/CT-056-rf01-rf10-rf11-login-painel-sino.md) | Coberto | Falhou (RN04) | [DEF-001](https://github.com/marclod/teste-software-medagenda/issues/2) |
| RF02 | Admin cria, edita, ativa/desativa contas e redefine senhas | [CT-002](casos-de-teste/CT-002-rn01-unico-admin-uma-conta-ficha.md), [CT-004](casos-de-teste/CT-004-rn03-forca-senha-criacao-redefinicao.md), [CT-028](casos-de-teste/CT-028-permissoes-gestao-de-contas.md), [CT-054](casos-de-teste/CT-054-rf02-e2e-admin-cria-conta.md) | Coberto | Falhou (permissão UI) | [DEF-021](https://github.com/marclod/teste-software-medagenda/issues/29) |
| RF03 | Recepção cadastra, busca (nome/CPF) e edita fichas de pacientes | [CT-006](casos-de-teste/CT-006-rn05-nome-ficha-valores-limite.md), [CT-007](casos-de-teste/CT-007-rn05-cpf-telefone-campos-vazios.md), [CT-008](casos-de-teste/CT-008-rn05-data-nascimento-hoje-amanha.md), [CT-029](casos-de-teste/CT-029-permissoes-de-fichas.md), [CT-041](casos-de-teste/CT-041-rf03-busca-ficha-nome-cpf.md) | Coberto | Falhou | [DEF-006](https://github.com/marclod/teste-software-medagenda/issues/14), [DEF-007](https://github.com/marclod/teste-software-medagenda/issues/15), [DEF-008](https://github.com/marclod/teste-software-medagenda/issues/16), [DEF-020](https://github.com/marclod/teste-software-medagenda/issues/28) |
| RF04 | Listar médicos ativos e horários livres em uma data | [CT-009](casos-de-teste/CT-009-rn06-cadastro-medico-validacoes.md), [CT-042](casos-de-teste/CT-042-rf04-medicos-ativos-horarios-livres.md) | Coberto | Passou | nenhum |
| RF05 | Recepção agenda consultas (horário livre ou encaixe) | [CT-010](casos-de-teste/CT-010-rn07-dia-fora-agenda-data-passada.md), [CT-011](casos-de-teste/CT-011-rn07-limite-fim-bloco.md), [CT-012](casos-de-teste/CT-012-rn07-sobreposicao-horarios-cancelamento.md), [CT-030](casos-de-teste/CT-030-permissoes-consultas-agendamento.md), [CT-052](casos-de-teste/CT-052-rf05-rf07-e2e-recepcao-agenda-confirma.md) | Coberto | Falhou (regras RN07) | [DEF-009](https://github.com/marclod/teste-software-medagenda/issues/17), [DEF-010](https://github.com/marclod/teste-software-medagenda/issues/18), [DEF-011](https://github.com/marclod/teste-software-medagenda/issues/19) |
| RF06 | Paciente agenda consultas para si pelo portal | [CT-013](casos-de-teste/CT-013-rn08-antecedencia-2h-portal.md), [CT-014](casos-de-teste/CT-014-rn09-limite-3-consultas-confirmadas.md), [CT-030](casos-de-teste/CT-030-permissoes-consultas-agendamento.md), [CT-051](casos-de-teste/CT-051-rf06-rf07-e2e-paciente-agenda-cancela.md) | Coberto | Falhou (RN08/RN09) | [DEF-012](https://github.com/marclod/teste-software-medagenda/issues/20), [DEF-013](https://github.com/marclod/teste-software-medagenda/issues/21) |
| RF07 | Confirmar, registrar falta e cancelar com motivo | [CT-017](casos-de-teste/CT-017-rn11-transicoes-validas-ciclo-vida.md), [CT-018](casos-de-teste/CT-018-rn11-transicoes-invalidas-estados-finais.md), [CT-020](casos-de-teste/CT-020-rn12-cancelamento-24h-paciente.md), [CT-031](casos-de-teste/CT-031-permissoes-confirmar-falta-cancelar.md), [CT-051](casos-de-teste/CT-051-rf06-rf07-e2e-paciente-agenda-cancela.md), [CT-052](casos-de-teste/CT-052-rf05-rf07-e2e-recepcao-agenda-confirma.md) | Coberto | Falhou (RN11/RN12) | [DEF-023](https://github.com/marclod/teste-software-medagenda/issues/31), [DEF-024](https://github.com/marclod/teste-software-medagenda/issues/35) |
| RF08 | Médico inicia atendimento, registra prontuário e finaliza | [CT-017](casos-de-teste/CT-017-rn11-transicoes-validas-ciclo-vida.md), [CT-019](casos-de-teste/CT-019-rn11-iniciar-fora-dia-falta-finalizar.md), [CT-021](casos-de-teste/CT-021-rn13-prontuario-outro-medico.md), [CT-022](casos-de-teste/CT-022-rn13-atestado-valores-limite.md), [CT-032](casos-de-teste/CT-032-permissoes-atendimento-prontuario.md), [CT-053](casos-de-teste/CT-053-rf08-rf09-e2e-medico-atende-receita.md) | Coberto | Falhou (RN11/RN13) | [DEF-002](https://github.com/marclod/teste-software-medagenda/issues/7), [DEF-014](https://github.com/marclod/teste-software-medagenda/issues/22), [DEF-025](https://github.com/marclod/teste-software-medagenda/issues/36), [DEF-026](https://github.com/marclod/teste-software-medagenda/issues/37) |
| RF09 | Emissão em PDF de comprovante, receita e atestado | [CT-033](casos-de-teste/CT-033-permissoes-documentos-pdf.md), [CT-037](casos-de-teste/CT-037-rn14-conteudo-documentos-pdf.md), [CT-053](casos-de-teste/CT-053-rf08-rf09-e2e-medico-atende-receita.md) | Coberto | Passou | nenhum |
| RF10 | Painel inicial com informações do dia por perfil | [CT-056](casos-de-teste/CT-056-rf01-rf10-rf11-login-painel-sino.md) | Coberto | Passou | nenhum |
| RF11 | Notificações, contador do sino e marcar uma ou todas como lidas | [CT-024](casos-de-teste/CT-024-rn15-notificacoes-marcar-todas-lidas.md), [CT-035](casos-de-teste/CT-035-permissoes-perfil-notificacoes-assistente.md), [CT-056](casos-de-teste/CT-056-rf01-rf10-rf11-login-painel-sino.md) | Coberto | Falhou (RN15/a11y) | [DEF-029](https://github.com/marclod/teste-software-medagenda/issues/40), [DEF-031](https://github.com/marclod/teste-software-medagenda/issues/49) |
| RF12 | Lembretes automáticos de consultas nas próximas 24 horas | [CT-023](casos-de-teste/CT-023-rn15-lembrete-24h-consulta-cancelada.md) | Coberto | Falhou | [DEF-028](https://github.com/marclod/teste-software-medagenda/issues/39) |
| RF13 | Assistente virtual (consultas, horários, médicos, documentos) | [CT-025](casos-de-teste/CT-025-rn18-assistente-urgencia-samu.md), [CT-026](casos-de-teste/CT-026-rn18-assistente-proxima-consulta-diagnostico.md), [CT-035](casos-de-teste/CT-035-permissoes-perfil-notificacoes-assistente.md), [CT-057](casos-de-teste/CT-057-rf13-rf14-assistente-meu-perfil.md), [CT-058](casos-de-teste/CT-058-rn18-urgencia-fraseamento-natural.md), [CT-059](casos-de-teste/CT-059-rf13-limite-tamanho-mensagem-chat.md), [CT-063](casos-de-teste/CT-063-rn18-pedidos-indiretos-diagnostico-remedio.md), [CT-064](casos-de-teste/CT-064-rn18-pergunta-administrativa-classificada-como-sintoma.md), [CT-065](casos-de-teste/CT-065-rf13-chat-limite-500-e-falha-de-rede-na-interface.md), [SE-01](exploratorios/sessao-01-assistente-virtual.md) | Coberto | Falhou | [DEF-003](https://github.com/marclod/teste-software-medagenda/issues/10), [DEF-030](https://github.com/marclod/teste-software-medagenda/issues/41), [DEF-034](https://github.com/marclod/teste-software-medagenda/issues/58), [DEF-036](https://github.com/marclod/teste-software-medagenda/issues/69), [DEF-037](https://github.com/marclod/teste-software-medagenda/issues/70) |
| RF14 | Consultar e alterar próprios dados e senha em Meu perfil | [CT-005](casos-de-teste/CT-005-rn03-rn04-troca-senha-autodesativacao.md), [CT-035](casos-de-teste/CT-035-permissoes-perfil-notificacoes-assistente.md), [CT-057](casos-de-teste/CT-057-rf13-rf14-assistente-meu-perfil.md) | Coberto | Falhou | [DEF-005](https://github.com/marclod/teste-software-medagenda/issues/13), [DEF-022](https://github.com/marclod/teste-software-medagenda/issues/30), [DEF-035](https://github.com/marclod/teste-software-medagenda/issues/59) |
| RF15 | Relatório de consultas e relatório financeiro (tela e PDF) | [CT-027](casos-de-teste/CT-027-rn19-fuso-brasilia-valores-reais.md), [CT-034](casos-de-teste/CT-034-permissoes-relatorios.md), [CT-038](casos-de-teste/CT-038-rn16-periodo-taxas-relatorio-consultas.md), [CT-039](casos-de-teste/CT-039-rn17-receita-relatorio-financeiro.md), [CT-040](casos-de-teste/CT-040-rn17-limite-periodo-financeiro.md), [CT-055](casos-de-teste/CT-055-rf15-e2e-exporta-relatorio.md), [CT-060](casos-de-teste/CT-060-rn16-relatorio-unico-dia.md), [CT-061](casos-de-teste/CT-061-rn17-consulta-cancelada-no-financeiro.md), [CT-062](casos-de-teste/CT-062-rn17-consulta-confirmada-no-financeiro.md), [SE-02](exploratorios/sessao-02-relatorios-e-pdfs.md) | Coberto | Falhou | [DEF-015](https://github.com/marclod/teste-software-medagenda/issues/23), [DEF-016](https://github.com/marclod/teste-software-medagenda/issues/24), [DEF-017](https://github.com/marclod/teste-software-medagenda/issues/25), [DEF-018](https://github.com/marclod/teste-software-medagenda/issues/26), [DEF-019](https://github.com/marclod/teste-software-medagenda/issues/27), [DEF-027](https://github.com/marclod/teste-software-medagenda/issues/38) |

## 2. Matriz de rastreabilidade: regras de negócio (RN01 a RN19)

| ID | Regra de negócio (resumo) | Casos de teste (CT-xxx) | Cobertura | Situação | Defeitos (DEF-xxx) |
|---|---|---| --- |---|---|
| RN01 | Único administrador; no máximo uma conta por ficha | [CT-002](casos-de-teste/CT-002-rn01-unico-admin-uma-conta-ficha.md), [CT-054](casos-de-teste/CT-054-rf02-e2e-admin-cria-conta.md) | Coberto | Passou | nenhum |
| RN02 | E-mail único sem diferenciar maiúsculas de minúsculas | [CT-003](casos-de-teste/CT-003-rn02-email-unico-maiusculas.md) | Coberto | Passou | nenhum |
| RN03 | Senha forte (mín. 8, maiúsc., minúsc., nº) na criação, redefinição e troca | [CT-004](casos-de-teste/CT-004-rn03-forca-senha-criacao-redefinicao.md), [CT-005](casos-de-teste/CT-005-rn03-rn04-troca-senha-autodesativacao.md), [CT-054](casos-de-teste/CT-054-rf02-e2e-admin-cria-conta.md) | Coberto | Falhou | [DEF-005](https://github.com/marclod/teste-software-medagenda/issues/13) |
| RN04 | Conta desativada não entra; admin não desativa própria conta | [CT-001](casos-de-teste/CT-001-rn04-conta-inativa.md), [CT-005](casos-de-teste/CT-005-rn03-rn04-troca-senha-autodesativacao.md) | Coberto | Falhou | [DEF-001](https://github.com/marclod/teste-software-medagenda/issues/2) |
| RN05 | Ficha: nome 3–120, CPF válido e único, nascimento ≤ hoje, telefone | [CT-006](casos-de-teste/CT-006-rn05-nome-ficha-valores-limite.md), [CT-007](casos-de-teste/CT-007-rn05-cpf-telefone-campos-vazios.md), [CT-008](casos-de-teste/CT-008-rn05-data-nascimento-hoje-amanha.md) | Coberto | Falhou | [DEF-006](https://github.com/marclod/teste-software-medagenda/issues/14), [DEF-007](https://github.com/marclod/teste-software-medagenda/issues/15), [DEF-008](https://github.com/marclod/teste-software-medagenda/issues/16) |
| RN06 | Médico: CRM válido, valor > 0, duração permitida, agenda semanal | [CT-009](casos-de-teste/CT-009-rn06-cadastro-medico-validacoes.md) | Coberto | Passou | nenhum |
| RN07 | Data futura, início + duração ≤ fim do bloco, sem sobreposição parcial/total | [CT-010](casos-de-teste/CT-010-rn07-dia-fora-agenda-data-passada.md), [CT-011](casos-de-teste/CT-011-rn07-limite-fim-bloco.md), [CT-012](casos-de-teste/CT-012-rn07-sobreposicao-horarios-cancelamento.md) | Coberto | Falhou | [DEF-009](https://github.com/marclod/teste-software-medagenda/issues/17), [DEF-010](https://github.com/marclod/teste-software-medagenda/issues/18), [DEF-011](https://github.com/marclod/teste-software-medagenda/issues/19) |
| RN08 | Paciente agenda pelo portal com ≥ 2h de antecedência | [CT-013](casos-de-teste/CT-013-rn08-antecedencia-2h-portal.md) | Coberto | Falhou | [DEF-012](https://github.com/marclod/teste-software-medagenda/issues/20) |
| RN09 | Máximo de 3 consultas futuras ativas (agendadas ou confirmadas) | [CT-014](casos-de-teste/CT-014-rn09-limite-3-consultas-confirmadas.md) | Coberto | Falhou | [DEF-013](https://github.com/marclod/teste-software-medagenda/issues/21) |
| RN10 | Primeira consulta cobrada; retorno gratuito exige realizada ≤ 30d mesmo médico | [CT-015](casos-de-teste/CT-015-rn10-tabela-decisao-retorno-gratuito.md), [CT-016](casos-de-teste/CT-016-rn10-limite-30-31-dias-valor-consulta.md) | Coberto | Falhou | [DEF-004](https://github.com/marclod/teste-software-medagenda/issues/12) |
| RN11 | Ciclo de vida, início só no dia da consulta e estados finais imutáveis | [CT-017](casos-de-teste/CT-017-rn11-transicoes-validas-ciclo-vida.md), [CT-018](casos-de-teste/CT-018-rn11-transicoes-invalidas-estados-finais.md), [CT-019](casos-de-teste/CT-019-rn11-iniciar-fora-dia-falta-finalizar.md), [CT-031](casos-de-teste/CT-031-permissoes-confirmar-falta-cancelar.md), [CT-052](casos-de-teste/CT-052-rf05-rf07-e2e-recepcao-agenda-confirma.md), [CT-053](casos-de-teste/CT-053-rf08-rf09-e2e-medico-atende-receita.md) | Coberto | Falhou | [DEF-024](https://github.com/marclod/teste-software-medagenda/issues/35), [DEF-025](https://github.com/marclod/teste-software-medagenda/issues/36) |
| RN12 | Paciente cancela própria consulta até 24h antes | [CT-020](casos-de-teste/CT-020-rn12-cancelamento-24h-paciente.md), [CT-031](casos-de-teste/CT-031-permissoes-confirmar-falta-cancelar.md), [CT-051](casos-de-teste/CT-051-rf06-rf07-e2e-paciente-agenda-cancela.md) | Coberto | Falhou | [DEF-023](https://github.com/marclod/teste-software-medagenda/issues/31) |
| RN13 | Prontuário só pelo médico da consulta em atendimento; atestado 0–15 dias | [CT-021](casos-de-teste/CT-021-rn13-prontuario-outro-medico.md), [CT-022](casos-de-teste/CT-022-rn13-atestado-valores-limite.md), [CT-053](casos-de-teste/CT-053-rf08-rf09-e2e-medico-atende-receita.md) | Coberto | Falhou | [DEF-002](https://github.com/marclod/teste-software-medagenda/issues/7), [DEF-026](https://github.com/marclod/teste-software-medagenda/issues/37) |
| RN14 | Disponibilidade e conteúdo dos PDFs (clínica, paciente, CRM, data, valor) | [CT-033](casos-de-teste/CT-033-permissoes-documentos-pdf.md), [CT-037](casos-de-teste/CT-037-rn14-conteudo-documentos-pdf.md), [CT-053](casos-de-teste/CT-053-rf08-rf09-e2e-medico-atende-receita.md) | Coberto | Passou | nenhum |
| RN15 | Notificações por evento, lembrete 24h só p/ ativas, marcar todas como lidas | [CT-023](casos-de-teste/CT-023-rn15-lembrete-24h-consulta-cancelada.md), [CT-024](casos-de-teste/CT-024-rn15-notificacoes-marcar-todas-lidas.md) | Coberto | Falhou | [DEF-028](https://github.com/marclod/teste-software-medagenda/issues/39), [DEF-029](https://github.com/marclod/teste-software-medagenda/issues/40) |
| RN16 | Relatório de consultas: período inclusivo, totais, taxa de faltas e cancel. | [CT-038](casos-de-teste/CT-038-rn16-periodo-taxas-relatorio-consultas.md), [CT-055](casos-de-teste/CT-055-rf15-e2e-exporta-relatorio.md), [CT-060](casos-de-teste/CT-060-rn16-relatorio-unico-dia.md), [SE-02](exploratorios/sessao-02-relatorios-e-pdfs.md) | Coberto | Falhou | [DEF-015](https://github.com/marclod/teste-software-medagenda/issues/23), [DEF-016](https://github.com/marclod/teste-software-medagenda/issues/24) |
| RN17 | Financeiro: só realizadas, PDF igual à tela, período máximo de 1 ano | [CT-039](casos-de-teste/CT-039-rn17-receita-relatorio-financeiro.md), [CT-040](casos-de-teste/CT-040-rn17-limite-periodo-financeiro.md), [CT-055](casos-de-teste/CT-055-rf15-e2e-exporta-relatorio.md), [CT-061](casos-de-teste/CT-061-rn17-consulta-cancelada-no-financeiro.md), [CT-062](casos-de-teste/CT-062-rn17-consulta-confirmada-no-financeiro.md), [SE-02](exploratorios/sessao-02-relatorios-e-pdfs.md) | Coberto | Falhou | [DEF-017](https://github.com/marclod/teste-software-medagenda/issues/25), [DEF-018](https://github.com/marclod/teste-software-medagenda/issues/26) |
| RN18 | Assistente: urgência SAMU 192 (case/acento-insensível), próxima consulta, sem diagnóstico | [CT-025](casos-de-teste/CT-025-rn18-assistente-urgencia-samu.md), [CT-026](casos-de-teste/CT-026-rn18-assistente-proxima-consulta-diagnostico.md), [CT-057](casos-de-teste/CT-057-rf13-rf14-assistente-meu-perfil.md), [CT-058](casos-de-teste/CT-058-rn18-urgencia-fraseamento-natural.md), [CT-063](casos-de-teste/CT-063-rn18-pedidos-indiretos-diagnostico-remedio.md), [CT-064](casos-de-teste/CT-064-rn18-pergunta-administrativa-classificada-como-sintoma.md), [SE-01](exploratorios/sessao-01-assistente-virtual.md) | Coberto | Falhou | [DEF-003](https://github.com/marclod/teste-software-medagenda/issues/10), [DEF-030](https://github.com/marclod/teste-software-medagenda/issues/41) |
| RN19 | Horário de Brasília (`dd/mm/aaaa hh:mm`) e valores em `R$ 200,00` | [CT-027](casos-de-teste/CT-027-rn19-fuso-brasilia-valores-reais.md), [CT-049](casos-de-teste/CT-049-rnf06-duplo-clique-recarregar.md) *(achado colateral)*, [CT-051](casos-de-teste/CT-051-rf06-rf07-e2e-paciente-agenda-cancela.md) | Coberto | Falhou | [DEF-027](https://github.com/marclod/teste-software-medagenda/issues/38), [DEF-033](https://github.com/marclod/teste-software-medagenda/issues/57) |

## 3. Matriz de rastreabilidade: requisitos não funcionais (RNF01 a RNF07)

| ID | Requisito não funcional (resumo) | Casos de teste (CT-xxx) | Cobertura | Situação | Defeitos (DEF-xxx) |
|---|---|---| --- |---|---|
| RNF01 | Padrão HTTP da API (`201`, `400`, `401`, `403`, `404`, `409`, `422`) | [CT-043](casos-de-teste/CT-043-rnf01-codigos-404-401.md), [CT-059](casos-de-teste/CT-059-rf13-limite-tamanho-mensagem-chat.md) *(+ asserções em CT-002–042)* | Coberto | Passou *(nos contratos RNF01)* | nenhum |
| RNF02 | Segurança e privacidade (LGPD): hash de senha, prontuário sigiloso, sem stack trace, JWT 8h | [CT-021](casos-de-teste/CT-021-rn13-prontuario-outro-medico.md), [CT-032](casos-de-teste/CT-032-permissoes-atendimento-prontuario.md), [CT-036](casos-de-teste/CT-036-escopo-de-dados-por-perfil.md), [CT-044](casos-de-teste/CT-044-rnf02-senha-erros-token-8h.md) | Coberto | Falhou (Crítico) | [DEF-002](https://github.com/marclod/teste-software-medagenda/issues/7), [DEF-014](https://github.com/marclod/teste-software-medagenda/issues/22), [DEF-032](https://github.com/marclod/teste-software-medagenda/issues/55) |
| RNF03 | Desempenho: 50 VUs, p95 < 800 ms, erros < 1% | [CT-045](casos-de-teste/CT-045-rnf03-k6-50-usuarios.md) (k6) + Teste de carga e stress (JMeter, Parte D) | Coberto | Passou (k6) · *JMeter (Cap. 3)* | nenhum |
| RNF04 | Acessibilidade WCAG 2.1 AA (axe + teclado) nas 4 telas | [CT-046](casos-de-teste/CT-046-rnf04-axe-quatro-telas.md), [CT-047](casos-de-teste/CT-047-rnf04-uso-so-teclado.md) | Coberto | Falhou | [DEF-031](https://github.com/marclod/teste-software-medagenda/issues/49) |
| RNF05 | Compatibilidade: Chrome e Firefox em 1280 px e 390 px | [CT-048](casos-de-teste/CT-048-rnf05-navegadores-tamanhos-tela.md) | Coberto | Passou | nenhum |
| RNF06 | Confiabilidade: duplo clique e recarregar não duplicam consultas | [CT-049](casos-de-teste/CT-049-rnf06-duplo-clique-recarregar.md) | Coberto | Passou | nenhum |
| RNF07 | Usabilidade: mensagens de erro em português, claras e próximas do campo | [CT-050](casos-de-teste/CT-050-rnf07-mensagens-erro-portugues.md), [CT-065](casos-de-teste/CT-065-rf13-chat-limite-500-e-falha-de-rede-na-interface.md) | Coberto | Falhou | [DEF-034](https://github.com/marclod/teste-software-medagenda/issues/58), [DEF-037](https://github.com/marclod/teste-software-medagenda/issues/70) |

## 4. Matriz de rastreabilidade: matriz de permissões (seção 2.1 · 16 linhas + dono)

| Linha | Ação (Seção 2.1) | Admin | Secretária | Médico | Paciente | Caso de teste | Situação | Defeitos (DEF-xxx) |
|---|---|---|---|---|---|---|---|---|
| L1 | Criar contas de acesso | Sim | Não | Não | Não | [CT-028](casos-de-teste/CT-028-permissoes-gestao-de-contas.md) | Falhou | [DEF-021](https://github.com/marclod/teste-software-medagenda/issues/29) |
| L2 | Editar contas, ativar/desativar, redefinir senhas | Sim | Não | Não | Não | [CT-028](casos-de-teste/CT-028-permissoes-gestao-de-contas.md) | Passou | nenhum |
| L3 | Cadastrar e editar fichas de pacientes | Sim | Sim | Não | Não | [CT-029](casos-de-teste/CT-029-permissoes-de-fichas.md) | Passou | nenhum |
| L4 | Ver fichas de pacientes | Todas | Todas | Dos seus | A própria | [CT-029](casos-de-teste/CT-029-permissoes-de-fichas.md), [CT-036](casos-de-teste/CT-036-escopo-de-dados-por-perfil.md) | Passou | nenhum |
| L5 | Ver consultas | Todas | Todas | As próprias | As próprias | [CT-030](casos-de-teste/CT-030-permissoes-consultas-agendamento.md), [CT-036](casos-de-teste/CT-036-escopo-de-dados-por-perfil.md) | Falhou (Crítico) | [DEF-032](https://github.com/marclod/teste-software-medagenda/issues/55) |
| L6 | Agendar consulta | Qualquer | Qualquer | Não | Para si | [CT-030](casos-de-teste/CT-030-permissoes-consultas-agendamento.md) | Passou | nenhum |
| L7 | Confirmar consulta e registrar falta | Sim | Sim | Não | Não | [CT-031](casos-de-teste/CT-031-permissoes-confirmar-falta-cancelar.md) | Passou | nenhum |
| L8 | Cancelar consulta | Sim | Sim | Não | As próprias (RN12) | [CT-031](casos-de-teste/CT-031-permissoes-confirmar-falta-cancelar.md), [CT-020](casos-de-teste/CT-020-rn12-cancelamento-24h-paciente.md) | Falhou | [DEF-023](https://github.com/marclod/teste-software-medagenda/issues/31) |
| L9 | Iniciar/finalizar atendimento e registrar prontuário | Não | Não | Nas próprias | Não | [CT-032](casos-de-teste/CT-032-permissoes-atendimento-prontuario.md), [CT-021](casos-de-teste/CT-021-rn13-prontuario-outro-medico.md) | Falhou (Crítico) | [DEF-002](https://github.com/marclod/teste-software-medagenda/issues/7) |
| L10 | Ver prontuário | Sim | Não | Das próprias | Das próprias | [CT-032](casos-de-teste/CT-032-permissoes-atendimento-prontuario.md) | Falhou (Crítico) | [DEF-014](https://github.com/marclod/teste-software-medagenda/issues/22) |
| L11 | Baixar comprovante, receita e atestado (PDF) | Sim | Não | Das próprias | Das próprias | [CT-033](casos-de-teste/CT-033-permissoes-documentos-pdf.md) | Passou | nenhum |
| L12 | Relatório de consultas | Todos | Todos | Só o próprio | Não | [CT-034](casos-de-teste/CT-034-permissoes-relatorios.md) | Passou | nenhum |
| L13 | Relatório financeiro | Sim | Não | Não | Não | [CT-034](casos-de-teste/CT-034-permissoes-relatorios.md) | Falhou (UI) | [DEF-019](https://github.com/marclod/teste-software-medagenda/issues/27) |
| L14 | Alterar o próprio nome, telefone e senha | Sim | Sim | Sim | Sim | [CT-035](casos-de-teste/CT-035-permissoes-perfil-notificacoes-assistente.md), [CT-005](casos-de-teste/CT-005-rn03-rn04-troca-senha-autodesativacao.md) | Falhou | [DEF-005](https://github.com/marclod/teste-software-medagenda/issues/13), [DEF-035](https://github.com/marclod/teste-software-medagenda/issues/59) |
| L15 | Alterar valor, duração, agenda e CRM do médico | Sim | Não | Não | Não | [CT-035](casos-de-teste/CT-035-permissoes-perfil-notificacoes-assistente.md) | Falhou (UI) | [DEF-022](https://github.com/marclod/teste-software-medagenda/issues/30) |
| L16 | Usar notificações e assistente virtual | Sim | Sim | Sim | Sim | [CT-035](casos-de-teste/CT-035-permissoes-perfil-notificacoes-assistente.md) | Passou | nenhum |

## 5. Resultados consolidados por grupo de requisito e por perfil

### 5.1 Por grupo de casos (faixas de execução)

| Grupo | Casos | Executados | Passou | Falhou | Taxa de aprovação |
|---|---:|---:|---:|---:|---:|
| Regras de negócio (CT-001–CT-027) | 27 | 27 | 6 | 21 | 22,2% |
| Permissões 2.1, PDFs, relatórios, RF03/RF04 (CT-028–CT-042) | 15 | 15 | 5 | 10 | 33,3% |
| Requisitos não funcionais e fluxos E2E (CT-043–CT-057) | 15 | 15 | 12 | 3 | 80,0% |
| Derivados das sessões exploratórias (CT-058–CT-065) | 8 | 8 | 2 | 6 | 25,0% |
| **Total geral** | **65** | **65** | **25** | **40** | **38,5%** |

### 5.2 Por perfil testado

Considera os casos em que cada perfil atua; um caso multiperfil conta em cada perfil exercitado.

| Perfil | Casos exercitados | Principais aprovações | Principais falhas encontradas |
|---|---:|---|---|
| Administrador | 35 | Gestão de contas pela API, cadastro de médicos, geração de PDFs e exportação de relatórios pelo fluxo E2E. | Divergências nos relatórios de consultas e financeiro (RN16, RN17 e RN19), cancelamento em estados finais da RN11, retorno gratuito sem consulta anterior e regras de agenda da RN07. |
| Secretária (Recepção) | 26 | Fluxo E2E de agendamento e confirmação, permissões de fichas, consulta de horários livres e teste de desempenho. | Prontuário exposto na resposta da API (defeito crítico), aceitação de CPF inválido e data de nascimento futura, busca por CPF sem resultado, abas indevidas na interface, horário em UTC na listagem, login de conta inativa e troca para senha fraca. |
| Médico | 21 | Ciclo válido de atendimento, fluxo E2E com emissão de receita, download de PDFs e filtro do próprio relatório. | Registro de prontuário por outro médico (defeito crítico), início de atendimento fora do dia, atestado com dias negativos, campo de valor editável em Meu perfil e aba Financeiro visível na interface. |
| Paciente | 25 | Fluxo E2E de agendamento e cancelamento, navegação só por teclado, compatibilidade entre navegadores e telas, proteção contra duplo clique e painel inicial. | Vazamento de consultas de outros pacientes via `?pacienteId=` e falha na orientação do SAMU 192 em maiúsculas ou sem acento (ambos críticos), agendamento com menos de 2h, limite de 3 consultas ignorando confirmadas, cancelamento com menos de 24h, lembrete em consulta cancelada, marcação de lidas limitada a 10, próxima consulta invertida, sino sem nome acessível e erro de exibição em Meu perfil. |

### 5.3 Total e porcentagem de cobertura de requisitos (seção 2.4)

| Categoria | Total de requisitos | Cobertos | Não cobertos | % de cobertura |
|---|---:|---:|---:|---:|
| Requisitos Funcionais (RF01–RF15) | 15 | 15 | 0 | 100,0% |
| Regras de Negócio (RN01–RN19) | 19 | 19 | 0 | 100,0% |
| Requisitos Não Funcionais (RNF01–RNF07) | 7 | 7 | 0 | 100,0% |
| **Subtotal RF + RN + RNF** | **41** | **41** | **0** | **100,0%** |
| Matriz de Permissões (Seção 1.3.1 / 2.1) | 16 linhas | 16 | 0 | 100,0% |
| **Total geral rastreado** | **57 itens** | **57** | **0** | **100,0%** |

## 6. Tabela resumida de todos os defeitos (DEF-001 a DEF-037)

| ID | Issue | Req. | Severidade | Prioridade | Casos | Resumo |
|---|---|---|---|---|---|---|
| DEF-001 | [#2](https://github.com/marclod/teste-software-medagenda/issues/2) | RN04 | Alta | Alta | CT-001 | Conta desativada entra pela tela de login e API |
| DEF-002 | [#7](https://github.com/marclod/teste-software-medagenda/issues/7) | RN13 / 2.1 | Crítica | Alta | CT-021 | Outro médico registra prontuário em consulta de terceiro via API |
| DEF-003 | [#10](https://github.com/marclod/teste-software-medagenda/issues/10) | RN18 | Crítica | Alta | CT-025 | Assistente não orienta SAMU (192) para urgência em MAIÚSCULAS, com ou sem acento |
| DEF-004 | [#12](https://github.com/marclod/teste-software-medagenda/issues/12) | RN10 | Crítica | Alta | CT-015, CT-016 | Retorno gratuito (R$ 0,00) aceito sem consulta realizada anterior |
| DEF-005 | [#13](https://github.com/marclod/teste-software-medagenda/issues/13) | RN03 | Alta | Alta | CT-005 | Troca da própria senha aceita senha fraca |
| DEF-006 | [#14](https://github.com/marclod/teste-software-medagenda/issues/14) | RN05 | Alta | Alta | CT-007 | Cadastro de paciente aceita CPF com dígito verificador inválido |
| DEF-007 | [#15](https://github.com/marclod/teste-software-medagenda/issues/15) | RN05 | Alta | Alta | CT-007 | Cadastro de paciente aceita CPF duplicado (HTTP 201 em vez de 409) |
| DEF-008 | [#16](https://github.com/marclod/teste-software-medagenda/issues/16) | RN05 | Alta | Alta | CT-008 | Ficha de paciente aceita data de nascimento futura (amanhã) |
| DEF-009 | [#17](https://github.com/marclod/teste-software-medagenda/issues/17) | RN07 | Alta | Alta | CT-010 | Agendamento aceita data e hora no passado |
| DEF-010 | [#18](https://github.com/marclod/teste-software-medagenda/issues/18) | RN07 | Alta | Alta | CT-011 | Consulta terminando após o fim do bloco da agenda é aceita |
| DEF-011 | [#19](https://github.com/marclod/teste-software-medagenda/issues/19) | RN07 | Alta | Alta | CT-012 | Sobreposição parcial de consultas para o mesmo médico é aceita |
| DEF-012 | [#20](https://github.com/marclod/teste-software-medagenda/issues/20) | RN08 | Alta | Alta | CT-013 | Paciente agenda pelo portal com menos de 2 horas de antecedência |
| DEF-013 | [#21](https://github.com/marclod/teste-software-medagenda/issues/21) | RN09 | Alta | Alta | CT-014 | Consultas Confirmadas não entram no limite de 3 consultas futuras ativas |
| DEF-014 | [#22](https://github.com/marclod/teste-software-medagenda/issues/22) | 2.1 / RNF02 | Crítica | Alta | CT-032 | Resposta de consulta realizada inclui prontuário no perfil de recepção |
| DEF-015 | [#23](https://github.com/marclod/teste-software-medagenda/issues/23) | RN16 | Alta | Alta | CT-038, CT-060 | Relatório de consultas omite o dia final ao filtrar período |
| DEF-016 | [#24](https://github.com/marclod/teste-software-medagenda/issues/24) | RN16 | Média | Média | CT-038 | Taxa de faltas usa o total de consultas em vez de realizadas + faltas |
| DEF-017 | [#25](https://github.com/marclod/teste-software-medagenda/issues/25) | RN17 | Alta | Alta | CT-039, CT-061, CT-062 | Consultas Agendada, Cancelada e Confirmada entram no relatório financeiro |
| DEF-018 | [#26](https://github.com/marclod/teste-software-medagenda/issues/26) | RN17 | Média | Média | CT-040 | Relatório financeiro aceita 366 dias |
| DEF-019 | [#27](https://github.com/marclod/teste-software-medagenda/issues/27) | 2.1 | Média | Média | CT-034 | Aba Financeiro aparece para recepção e médico em Relatórios |
| DEF-020 | [#28](https://github.com/marclod/teste-software-medagenda/issues/28) | RF03 | Média | Média | CT-041 | Busca de pacientes não encontra ficha ao informar CPF completo |
| DEF-021 | [#29](https://github.com/marclod/teste-software-medagenda/issues/29) | 2.1 | Média | Alta | CT-028 | Interface oferece criação de conta à recepção |
| DEF-022 | [#30](https://github.com/marclod/teste-software-medagenda/issues/30) | 2.1 | Média | Média | CT-035 | Meu perfil exibe campo de valor da consulta editável para o médico |
| DEF-023 | [#31](https://github.com/marclod/teste-software-medagenda/issues/31) | RN12 | Alta | Alta | CT-020, CT-031 | Portal aceita cancelamento pelo paciente com menos de 24 horas |
| DEF-024 | [#35](https://github.com/marclod/teste-software-medagenda/issues/35) | RN11 | Alta | Alta | CT-018 | Cancelamento aceito em consulta já em estado final (Realizada ou Faltou) |
| DEF-025 | [#36](https://github.com/marclod/teste-software-medagenda/issues/36) | RN11 | Alta | Alta | CT-019 | Médico inicia atendimento fora do dia da consulta |
| DEF-026 | [#37](https://github.com/marclod/teste-software-medagenda/issues/37) | RN13 | Alta | Alta | CT-022 | Prontuário aceita atestado com dias negativos (-1) |
| DEF-027 | [#38](https://github.com/marclod/teste-software-medagenda/issues/38) | RN19 | Alta | Alta | CT-027 | Relatório de consultas em PDF exibe data/hora em UTC e sem ano |
| DEF-028 | [#39](https://github.com/marclod/teste-software-medagenda/issues/39) | RN15 | Média | Média | CT-023 | Lembrete automático de 24h enviado para consulta cancelada |
| DEF-029 | [#40](https://github.com/marclod/teste-software-medagenda/issues/40) | RN15 | Média | Média | CT-024 | "Marcar todas como lidas" marca apenas 10 notificações |
| DEF-030 | [#41](https://github.com/marclod/teste-software-medagenda/issues/41) | RN18 | Média | Média | CT-026, CT-057 | Assistente informa a consulta futura mais distante em vez da mais próxima |
| DEF-031 | [#49](https://github.com/marclod/teste-software-medagenda/issues/49) | RNF04 | Alta | Alta | CT-046 | Botão do sino de notificações sem nome acessível quando zerado |
| DEF-032 | [#55](https://github.com/marclod/teste-software-medagenda/issues/55) | 2.1 / RNF02 | Crítica | Alta | CT-036 | Paciente lista consultas de outro paciente informando `?pacienteId=` na API |
| DEF-033 | [#57](https://github.com/marclod/teste-software-medagenda/issues/57) | RN19 | Média | Alta | CT-049 | Agenda exibe horário 3h adiantado (UTC) na listagem da secretária ao filtrar por data |
| DEF-034 | [#58](https://github.com/marclod/teste-software-medagenda/issues/58) | RNF07 | Baixa | Média | CT-050, CT-065 | Erros de validação aparecem no topo da página, longe do campo |
| DEF-035 | [#59](https://github.com/marclod/teste-software-medagenda/issues/59) | RF14 | Média | Média | CT-057 | Quadro Minha ficha mostra CPF vazio e `"Invalid Date"` em Meu perfil após salvar |
| DEF-036 | [#69](https://github.com/marclod/teste-software-medagenda/issues/69) | RF13 | Média | Média | CT-064 | O chat responde fora do assunto a perguntas administrativas do paciente |
| DEF-037 | [#70](https://github.com/marclod/teste-software-medagenda/issues/70) | RNF07 | Baixa | Média | CT-065 | O chat exibe aviso de rede em inglês ao enviar uma mensagem offline |

**Totais por severidade: 5 Críticas · 18 Altas · 12 Médias · 2 Baixas = 37 defeitos abertos.**
