# Automação de API, BDD e GitHub Actions

Os testes usam a versão do MedAgenda importada no commit `9ca0430` e seguem a especificação do sistema e o Plano de Testes da Fase 1 (v9). O Docker Compose do repositório sobe o sistema, e os testes chamam a API REST com dados fictícios.

## Rodar localmente

Use uma instância de demonstração. O seed recria os dados a cada rodada. Com Node.js 22 instalado, rode na raiz do repositório.

```powershell
$env:CI = 'true'
$env:TZ = 'America/Sao_Paulo'
docker compose -f medagenda/docker-compose.yml up --build -d
node tests/utils/aguardar-api.cjs
docker compose -f medagenda/docker-compose.yml exec -T api npm run seed
npm.cmd ci --prefix tests/api
npm.cmd test --prefix tests/api
```

Para o BDD, restaure os dados de demonstração e use o lock de sua suíte.

```powershell
docker compose -f medagenda/docker-compose.yml exec -T api npm run seed
npm.cmd ci --prefix tests/bdd
npm.cmd test --prefix tests/bdd
```

Os relatórios locais ficam em `tests/api/reports/jest-api.xml`, `tests/bdd/reports/cucumber.xml` e `tests/bdd/reports/cucumber.html`. Os testes usam contas do seed como referência e criam registros próprios pela API para os cenários que alteram dados. As datas são relativas e calculadas em `America/Sao_Paulo`. Para o assistente, use a configuração padrão sem chave de IA externa.

## Conferir no GitHub

Depois de enviar a branch, abra **Actions → Testes MedAgenda** e selecione a execução. Cada suíte tem seu próprio ambiente, seed e artefato. Na página da execução, **Artifacts** oferece os relatórios e os logs do Compose. Na branch padrão, o botão **Run workflow** também permite iniciar novas execuções.

Se Actions estiver desabilitado ou houver uma política de restrição, o mantenedor pode conferir **Settings → Actions → General**. O workflow usa as ações oficiais `actions/checkout`, `actions/setup-node` e `actions/upload-artifact`, com permissão de leitura do código.

Se a instalação falhar, confira o lock da suíte. Se a saúde da API ou o seed falhar, confira os logs do Compose. Quando um teste revelar um defeito, registre o requisito, o caso de teste e a evidência. O relatório do job preserva a falha para investigação. [Modelo de issue](../.github/ISSUE_TEMPLATE/bug.md)

## Falhas conhecidas no CI

Na API, os testes marcados com `test.failing` trazem o número do defeito e da issue. A preparação e a conferência da resposta registrada acontecem antes da asserção marcada. Um erro de ambiente ou uma resposta diferente das previstas continua reprovando o teste. Quando a regra começa a passar, o Jest aponta que a falha esperada precisa ser revista.

No BDD, o cenário da RN04 fica identificado por `@defeito`, `@DEF-001` e `@issue-2`. No CI, ele aparece como pulado nos relatórios JUnit e HTML. A falha observada e a evidência da execução ficam na [DEF-001](https://github.com/marclod/teste-software-medagenda/issues/2).

A execução [#53 da main](https://github.com/marclod/teste-software-medagenda/actions/runs/47981305034) preserva os resultados anteriores ao tratamento. Na API, as verificações da [DEF-001](https://github.com/marclod/teste-software-medagenda/issues/2) e da [DEF-014](https://github.com/marclod/teste-software-medagenda/issues/22) aparecem como puladas no JUnit do CI, com o ID da issue no nome do teste. A DEF-014 afeta apenas a verificação da Secretaria nesse cenário. Os outros perfis continuam na matriz de permissões.

## Cobertura inicial e rastreabilidade

A tabela resume a cobertura das suítes de API e BDD. Os registros de execução, as evidências e os vínculos com as issues ficam nos casos correspondentes. [Casos de teste](casos-de-teste/)

| Área | Regras | O que esta suíte verifica |
| --- | --- | --- |
| Ambiente e contas | RF01, RN01–RN04, RNF01, RNF02 | Saúde, login, cadastro de administrador, ficha com uma conta, duplicidade de e-mail, regras de senha, conta inativa, ausência de credencial na resposta, requisição sem sessão e duração declarada do token. |
| Fichas e médicos | RN05, RN06 | Nome nos limites 2/3/120/121, CPF inválido ou duplicado, nascimento hoje ou amanhã, CRM, valor, duração e agenda de médico. |
| Agendamento | RN07–RN10 | Início e fim de bloco, conflito total e parcial, horário liberado após cancelamento, antecedência do portal, quarta consulta e retorno sem consulta realizada. |
| Atendimento | RN11–RN13 | Consulta cancelada não volta a confirmada, início fora do dia da consulta, cancelamento abaixo e acima de 24 h e prontuário fora do atendimento. |
| PDFs | RF09, RN14, RN19 | Tipo e assinatura do arquivo, cabeçalho, paciente, médico, CRM na receita e no atestado, data, hora de Brasília, valor, prescrição e dias de atestado. A vírgula entre data e hora é aceita na verificação do fuso. |
| Notificações e assistente | RN15, RN18 | Contagem antes e depois de marcar todas como lidas, urgência com variações de escrita e a consulta futura mais próxima. |
| Relatórios | RN16, RN17 | Inclusão dos dias do período, taxas, consulta agendada fora da receita, período superior a um ano e comparação de PDFs com respostas JSON. |
| Matriz 2.1 | Quatro perfis | Verificações parametrizadas para as 16 linhas de ação. Para falta e atendimento, a suíte exercita bloqueios de perfil e de estado. Para perfil próprio, verifica edição e usa uma conta descartável no cenário de troca de senha. |
| BDD | RN02, RN04, RN05 | Três regras executáveis em português, com Esquema do Cenário e quatro valores de fronteira de nome. |

Os cenários temporais usam um médico de teste com agenda diária ampla para serem executáveis também no fim de semana. Eles escolhem valores próximos a 2 h e 24 h quando o horário cabe na agenda. Na virada do dia, podem usar outro valor do mesmo lado do limite. Registre os testes no limite exato com hora de referência controlada. Os casos manuais da entrega também devem completar as transições válidas do atendimento, a falta após o horário, os limites de dias de atestado e de retorno, a política de lembretes e as verificações de propriedade que extrapolam os cenários implementados aqui. A comparação do relatório PDF com a tela precisa da execução pela interface.

## Relatórios e evidências do CI

O job de carga usa o k6 2.4.0 e publica o relatório HTML, o resumo JSON e o log em `medagenda-carga`. O RNF03 exige p95 abaixo de 800 ms e menos de 1% de erros com 50 usuários simultâneos. [CT-045](casos-de-teste/CT-045-rnf03-k6-50-usuarios.md)

Os casos de teste registram a navegação só pelo teclado e a compatibilidade entre navegadores e tamanhos de tela. [CT-047](casos-de-teste/CT-047-rnf04-uso-so-teclado.md) e [CT-048](casos-de-teste/CT-048-rnf05-navegadores-tamanhos-tela.md).

Para demonstrar a estabilidade prevista no Plano de Testes da Fase 1, registre três execuções consecutivas bem-sucedidas no GitHub Actions. Inclua uma captura do pipeline aprovado e os links das execuções e dos artefatos no relatório final.

Consulte também o [guia de início rápido do GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart).
