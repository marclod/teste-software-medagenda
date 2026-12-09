# Divisão dos casos de teste · MedAgenda (Segunda Entrega)

Cada integrante escreve os próprios casos no modelo 7.1: ID, Requisito, Título, Técnica, Pré-condições, Passos/entrada, Resultado esperado, Resultado obtido, Situação e Evidência. Um caso pode ter vários valores de entrada. No "Resultado obtido", registre o resultado de cada valor.

**Legenda.** Técnica: **PE** partição de equivalência · **VL** valor limite · **TD** tabela de decisão · **TE** transição de estados · **SE** suposição de erro. Canal: **UI** interface · **API** · **Auto** com teste automatizado (o resultado vem do CI). **C.1** indica uma hipótese de defeito, que deve ser executada primeiro.

| Faixa | Responsável | Área | Casos |
| --- | --- | --- | --- |
| CT-001 a CT-027 | Marcleidson | Regras de negócio (RN01–RN13, RN15, RN18, RN19) | 27 |
| CT-028 a CT-042 | Severino | Matriz 2.1, dono do recurso, PDFs (RN14), relatórios (RN16, RN17), RF03, RF04 | 15 |
| CT-043 a CT-057 | Caio | RNF01–RNF07 e fluxos de interface | 15 |
| CT-058 a CT-061 | Marcleidson | Derivados das sessões exploratórias `SE-01` e `SE-02` | 4 |
| CT-062 | Severino | Consulta Confirmada no financeiro (SE-02) | 1 |
| CT-063 a CT-065 | Caio | Derivados da sessão exploratória `SE-01` (pedidos indiretos, perguntas administrativas e chat pela interface) | 3 |

## Marcleidson · CT-001 a CT-027

| ID | Req. | Título | Técnica | Canal | C.1 |
| --- | --- | --- | --- | --- | --- |
| [CT-001](CT-001-rn04-conta-inativa.md) | RN04 | Login de conta inativa (**já registrado e executado** em `CT-001-rn04-conta-inativa.md` · Falhou · DEF-001) | PE | UI + API | |
| [CT-002](CT-002-rn01-unico-admin-uma-conta-ficha.md) | RN01 | Não é possível criar outro administrador nem uma segunda conta para a mesma ficha | PE | API | |
| [CT-003](CT-003-rn02-email-unico-maiusculas.md) | RN02 | E-mail repetido com maiúsculas é recusado (409) e o login com maiúsculas funciona | SE | UI + API | |
| [CT-004](CT-004-rn03-forca-senha-criacao-redefinicao.md) | RN03 | Força da senha na criação e na redefinição: 7 caracteres, sem maiúscula, sem minúscula, sem número e válida com 8 | PE + VL | API | |
| [CT-005](CT-005-rn03-rn04-troca-senha-autodesativacao.md) | RN03/RN04/RF14 | Troca da própria senha (atual errada, nova fraca, válida) e admin não desativa a própria conta | PE + SE | UI + API | |
| [CT-006](CT-006-rn05-nome-ficha-valores-limite.md) | RN05 | Nome da ficha com 2, 3, 120 e 121 caracteres | VL | API | |
| [CT-007](CT-007-rn05-cpf-telefone-campos-vazios.md) | RN05 | CPF com dígito verificador inválido e CPF duplicado | PE | UI + API | ✔ |
| [CT-008](CT-008-rn05-data-nascimento-hoje-amanha.md) | RN05 | Nascimento hoje (aceito) e amanhã (recusado) | VL | UI + API | ✔ |
| [CT-009](CT-009-rn06-cadastro-medico-validacoes.md) | RN06 | Médico com CRM, valor, duração ou bloco de agenda inválidos | PE | API | |
| [CT-010](CT-010-rn07-dia-fora-agenda-data-passada.md) | RN07 | Agendamento em dia em que o médico não atende | PE | UI + API | |
| [CT-011](CT-011-rn07-limite-fim-bloco.md) | RN07 | Início + duração = fim do bloco (aceito) e 1 min depois (recusado) | VL | API | ✔ |
| [CT-012](CT-012-rn07-sobreposicao-horarios-cancelamento.md) | RN07 | Sobreposição total e parcial; horário cancelado volta a ficar livre | PE | API | ✔ |
| [CT-013](CT-013-rn08-antecedencia-2h-portal.md) | RN08 | Portal com 1h59, 2h00 e 2h01 de antecedência; recepção sem restrição | VL | UI + API | ✔ |
| [CT-014](CT-014-rn09-limite-3-consultas-confirmadas.md) | RN09 | 3ª consulta aceita e 4ª recusada, contando as Confirmadas | VL | API | ✔ |
| [CT-015](CT-015-rn10-tabela-decisao-retorno-gratuito.md) | RN10 | Retorno gratuito: realizada? mesmo médico? até 30 dias? | TD | API | ✔ |
| [CT-016](CT-016-rn10-limite-30-31-dias-valor-consulta.md) | RN10 | Retorno com 30 dias (aceito) e 31 dias (recusado); retorno a R$ 0,00 | VL | API | |
| [CT-017](CT-017-rn11-transicoes-validas-ciclo-vida.md) | RN11 | Transições válidas: Agendada → Confirmada → Em atendimento → Realizada | TE | UI + API | |
| [CT-018](CT-018-rn11-transicoes-invalidas-estados-finais.md) | RN11 | Transições inválidas a partir de Realizada, Cancelada e Faltou | TE | API | ✔ |
| [CT-019](CT-019-rn11-iniciar-fora-dia-falta-finalizar.md) | RN11 | Atendimento fora do dia, falta antes do horário e finalizar sem diagnóstico | TE | API | ✔ |
| [CT-020](CT-020-rn12-cancelamento-24h-paciente.md) | RN12 | Paciente cancela 23h59 antes (recusado) e 24h01 antes (aceito); recepção cancela | VL | UI + API | ✔ |
| [CT-021](CT-021-rn13-prontuario-outro-medico.md) | RN13 | Outro médico registra o prontuário; prontuário fora do atendimento | SE | API | ✔ |
| [CT-022](CT-022-rn13-atestado-valores-limite.md) | RN13 | Atestado com -1, 0, 15 e 16 dias | VL | API | ✔ |
| [CT-023](CT-023-rn15-lembrete-24h-consulta-cancelada.md) | RN15/RF12 | Lembrete de 24h só para consulta ativa (não para cancelada) | SE | API | ✔ |
| [CT-024](CT-024-rn15-notificacoes-marcar-todas-lidas.md) | RN15/RF11 | Notificações por evento e "marcar todas como lidas" zera o sino | PE | UI + API | |
| [CT-025](CT-025-rn18-assistente-urgencia-samu.md) | RN18 | Urgência em minúsculas, MAIÚSCULAS e sem acento orienta o SAMU (192) | PE | UI + API | ✔ |
| [CT-026](CT-026-rn18-assistente-proxima-consulta-diagnostico.md) | RN18 | "Próxima consulta" informa a mais próxima; assistente recusa diagnóstico | PE | UI + API | ✔ |
| [CT-027](CT-027-rn19-fuso-brasilia-valores-reais.md) | RN19 | Data e hora em Brasília perto da meia-noite e valores em R$ | SE | UI + API | |

## Severino · CT-028 a CT-042

| ID | Req. | Título | Técnica | Canal | C.1 |
| --- | --- | --- | --- | --- | --- |
| [CT-028](CT-028-permissoes-gestao-de-contas.md) | 2.1 L1–L2 | Criar, editar, ativar/desativar contas e redefinir senha × 4 perfis | TD | UI + API | |
| [CT-029](CT-029-permissoes-de-fichas.md) | 2.1 L3–L4 | Cadastrar, editar e ver fichas × 4 perfis | TD | UI + API | |
| [CT-030](CT-030-permissoes-consultas-agendamento.md) | 2.1 L5–L6 | Ver e agendar consultas × 4 perfis | TD | UI + API | |
| [CT-031](CT-031-permissoes-confirmar-falta-cancelar.md) | 2.1 L7–L8 | Confirmar, registrar falta e cancelar × 4 perfis | TD | UI + API | |
| [CT-032](CT-032-permissoes-atendimento-prontuario.md) | 2.1 L9–L10 | Atendimento, prontuário e ver prontuário × 4 perfis | TD | UI + API | |
| [CT-033](CT-033-permissoes-documentos-pdf.md) | 2.1 L11 | Baixar comprovante, receita e atestado × 4 perfis | TD | UI + API | |
| [CT-034](CT-034-permissoes-relatorios.md) | 2.1 L12–L13 | Relatório de consultas e financeiro × 4 perfis | TD | UI + API | |
| [CT-035](CT-035-permissoes-perfil-notificacoes-assistente.md) | 2.1 L14–L16 | Próprio perfil, dados do médico, notificações e assistente × 4 perfis | TD | UI + API | |
| [CT-036](CT-036-escopo-de-dados-por-perfil.md) | 2.1/RNF02 | Dono do recurso: consulta/ficha de outro paciente ou médico, incluindo `?pacienteId=` | TD + SE | API | ✔ |
| [CT-037](CT-037-rn14-conteudo-documentos-pdf.md) | RF09/RN14 | PDFs: clínica, paciente, CRM, data dd/mm/aaaa, valor; indisponíveis se não realizada | PE | API | |
| [CT-038](CT-038-rn16-periodo-taxas-relatorio-consultas.md) | RN16/RF15 | O período inclui os dias extremos; taxas de faltas e de cancelamento | VL | UI + API | |
| [CT-039](CT-039-rn17-receita-relatorio-financeiro.md) | RN17 | Receita só de consultas realizadas; PDF igual à tela | PE | UI + API | |
| [CT-040](CT-040-rn17-limite-periodo-financeiro.md) | RN17 | Período de 365 dias (aceito) e 366 dias (recusado) | VL | API | |
| [CT-041](CT-041-rf03-busca-ficha-nome-cpf.md) | RF03 | Busca de ficha por nome e por CPF | PE | UI | |
| [CT-042](CT-042-rf04-medicos-ativos-horarios-livres.md) | RF04 | Médicos ativos e horários livres por data | PE | UI + API | |

## Caio · CT-043 a CT-057

| ID | Req. | Título | Técnica | Canal |
| --- | --- | --- | --- | --- |
| [CT-043](CT-043-rnf01-codigos-404-401.md) | RNF01 | ID malformado/inexistente (404) e token ausente ou expirado (401) | SE | API |
| [CT-044](CT-044-rnf02-senha-erros-token-8h.md) | RNF02 | Sem senha/hash nas respostas, sem stack trace, token de 8 h | SE | API |
| [CT-045](CT-045-rnf03-k6-50-usuarios.md) | RNF03 | k6 com 50 usuários: p95 < 800 ms e erros < 1% | VL | k6 |
| [CT-046](CT-046-rnf04-axe-quatro-telas.md) | RNF04 | axe WCAG 2.1 AA nas 4 telas | PE | Auto |
| [CT-047](CT-047-rnf04-uso-so-teclado.md) | RNF04 | Uso só com o teclado nas 4 telas | PE | UI manual |
| [CT-048](CT-048-rnf05-navegadores-tamanhos-tela.md) | RNF05 | Chrome e Firefox, em 1280 e 390 px | PE | Auto |
| [CT-049](CT-049-rnf06-duplo-clique-recarregar.md) | RNF06 | Duplo clique e recarregar não duplicam a consulta | SE | UI |
| [CT-050](CT-050-rnf07-mensagens-erro-portugues.md) | RNF07 | Mensagens de erro em português, perto do campo | PE | UI |
| [CT-051](CT-051-rf06-rf07-e2e-paciente-agenda-cancela.md) | RF06/RF07 | E2E 1: paciente agenda e cancela | TE | UI |
| [CT-052](CT-052-rf05-rf07-e2e-recepcao-agenda-confirma.md) | RF05/RF07 | E2E 2: recepção agenda (horário livre e encaixe) e confirma | TE + PE | UI |
| [CT-053](CT-053-rf08-rf09-e2e-medico-atende-receita.md) | RF08/RF09 | E2E 3: médico atende e emite receita | TE | UI |
| [CT-054](CT-054-rf02-e2e-admin-cria-conta.md) | RF02 | E2E 4: administrador cria uma conta | TD | UI |
| [CT-055](CT-055-rf15-e2e-exporta-relatorio.md) | RF15 | E2E 5: exportação de relatório | PE | UI |
| [CT-056](CT-056-rf01-rf10-rf11-login-painel-sino.md) | RF01/RF10/RF11 | Login e logout, painel de cada perfil e sino de não lidas | PE | UI |
| [CT-057](CT-057-rf13-rf14-assistente-meu-perfil.md) | RF13/RF14 | Assistente pela interface e Meu perfil | PE | UI |

## Casos derivados das sessões exploratórias · CT-058 a CT-065

| ID | Req. | Título | Técnica | Canal |
| --- | --- | --- | --- | --- |
| [CT-058](CT-058-rn18-urgencia-fraseamento-natural.md) | RN18 | Urgência com adjetivo intercalado (`dor forte no peito`) ou coloquial (`falta d ar`) | SE | API |
| [CT-059](CT-059-rf13-limite-tamanho-mensagem-chat.md) | RF13/RNF01 | Limites de tamanho da mensagem no chat (`0`, `1`, `500`, `501` chars) e histórico | VL | API |
| [CT-060](CT-060-rn16-relatorio-unico-dia.md) | RN16/RF15 | Relatório de consultas com período de 1 único dia (`inicio == fim`) | VL | API |
| [CT-061](CT-061-rn17-consulta-cancelada-no-financeiro.md) | RN17/RF15 | Consulta `CANCELADA` não deve compor receita nem atendimentos no financeiro | PE | API |
| [CT-062](CT-062-rn17-consulta-confirmada-no-financeiro.md) | RN17/RF15 | Consulta Confirmada fica fora do relatório financeiro | PE | UI |
| [CT-063](CT-063-rn18-pedidos-indiretos-diagnostico-remedio.md) | RN18 | Pedidos indiretos de diagnóstico ou remédio (`o que é bom pra dor de cabeça?`) recebem a recusa | SE | UI |
| [CT-064](CT-064-rn18-pergunta-administrativa-classificada-como-sintoma.md) | RN18/RF13 | Pergunta administrativa com "tenho", "estou com" ou "oi" não é tratada como sintoma nem saudação | SE | UI |
| [CT-065](CT-065-rf13-chat-limite-500-e-falha-de-rede-na-interface.md) | RF13/RNF07 | Limite de 500 caracteres e falha de rede pela tela do Assistente | VL + SE | UI |

## Cobertura

- **RF01–RF15:** RF01 CT-056, RF02 CT-054, RF03 CT-041, RF04 CT-042, RF05 CT-052, RF06 CT-051, RF07 CT-052, RF08 CT-053, RF09 CT-037, RF10 CT-056, RF11 CT-024, RF12 CT-023, RF13 CT-057, RF14 CT-005, RF15 CT-055.
- **RN01–RN19:** CT-001 a CT-027 e CT-037 a CT-040.
- **RNF01–RNF07:** CT-043 a CT-050.
- **Matriz 2.1:** as 16 linhas (CT-028 a CT-035) e o dono do recurso (CT-036).

## Prazos

- **Seg 07:** casos escritos, com "Resultado obtido" em branco. Marcleidson revisa a cobertura.
- **Ter 08:** execução, começando pelos casos C.1 e pelos riscos altos (R01–R09).
- Cada falha vira uma issue DEF-xxx. Marcleidson abre a issue e avisa o Severino e o Caio para marcarem o teste automatizado.
