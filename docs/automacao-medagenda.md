# Automação de API, BDD e GitHub Actions

O pacote usa como referência o commit `9ca0430`, o Plano de Testes da Fase 1 (v9), a checklist da Segunda Entrega e o README do grupo. A pasta `medagenda/` vem do repositório e é executada pelo Compose original. Os testes chamam a API REST em execução e usam dados fictícios.

## Preparar a branch

1. Na raiz do repositório, confira `git status` e crie a branch com `git switch -c testes/ci-api-bdd`.
2. Extraia o pacote **na raiz** do repositório. Preserve as pastas `.github/`, `tests/` e `docs/`. Se já houver arquivos de mesmo nome, compare as versões antes de copiar.
3. Com Node.js 22 e internet, gere os locks uma vez e inclua os dois no commit. Use estes comandos no PowerShell, a partir da raiz.

   ```powershell
   Push-Location tests/api
   npm.cmd install --package-lock-only --ignore-scripts --no-audit --no-fund
   Pop-Location

   Push-Location tests/bdd
   npm.cmd install --package-lock-only --ignore-scripts --no-audit --no-fund
   Pop-Location
   ```

4. Confira se existem `tests/api/package-lock.json` e `tests/bdd/package-lock.json`. O workflow usa `npm ci` com esses arquivos para reproduzir as dependências.

## Rodar localmente antes do primeiro push

Use o banco local de demonstração. O seed recria os dados da rodada.

```powershell
docker compose -f medagenda/docker-compose.yml up --build -d
node tests/utils/aguardar-api.cjs
docker compose -f medagenda/docker-compose.yml exec -T api npm run seed
npm.cmd ci --prefix tests/api
npm.cmd run test:smoke --prefix tests/api
npm.cmd test --prefix tests/api
```

Para o BDD, prepare outra rodada para restaurar os dados de demonstração.

```powershell
docker compose -f medagenda/docker-compose.yml exec -T api npm run seed
npm.cmd ci --prefix tests/bdd
npm.cmd test --prefix tests/bdd
```

Os relatórios locais ficam em `tests/api/reports/jest-api.xml`, `tests/bdd/reports/cucumber.xml` e `tests/bdd/reports/cucumber.html`. Os passos de teste usam contas do seed como referência e criam registros próprios pela API para os cenários que alteram dados. As datas são relativas e calculadas em `America/Sao_Paulo`. Para o assistente, use a configuração padrão sem chave de IA externa.

## Configurar no GitHub

1. Se Actions estiver desabilitado ou houver uma política de restrição, o mantenedor pode conferir **Settings → Actions → General**. O workflow usa as ações oficiais `actions/checkout`, `actions/setup-node` e `actions/upload-artifact`, com permissão de leitura do código.
2. Adicione os arquivos e os dois locks, revise o conteúdo preparado e envie a branch.

   ```powershell
   git add .github/workflows/testes.yml tests/api tests/bdd tests/utils docs/automacao-medagenda.md
   git diff --cached --stat
   git commit -m "adiciona CI e testes de API e BDD do MedAgenda"
   git push -u origin testes/ci-api-bdd
   ```

3. Abra **Actions → Testes MedAgenda** e selecione a execução da branch. A suíte API e a suíte BDD têm ambientes separados. Em cada uma, confira a instalação, a subida do Compose, a saúde, o seed e os testes. Na página da execução, **Artifacts** oferece `medagenda-api` e `medagenda-bdd`.
4. Abra um pull request da sua branch para a `main` para revisão do grupo. Depois de integrar a configuração à branch padrão, o botão **Run workflow** permite novas execuções manuais, além das que acontecem a cada push.

Se a etapa de instalação falhar por ausência de lock, gere e inclua o lock da suíte na branch. Se a saúde ou o seed falhar, consulte os logs do Compose e o resultado da preparação antes de interpretar os testes. Se um caso funcional falhar, guarde a evidência e trate a divergência com o grupo seguindo a seção 7.2. A RN04 já tem evidência manual no ambiente de 06/12. Os testes mantêm a expectativa da especificação, e o workflow preserva o estado de falha mesmo quando publica os relatórios.

## Cobertura inicial e rastreabilidade

Use a coluna de regra ou requisito para ligar os casos à matriz do Marcleidson. A numeração `CT-xxx` e a ligação com `DEF-xxx` ficam para o grupo preencher com os IDs reais depois da execução e da triagem.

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

## Fechar a seção D

Caio entra com Playwright e Page Objects, axe e k6. Integre esses comandos como trabalhos próprios no Actions quando os arquivos e as dependências das suítes estiverem no repositório. Use um ambiente de teste preparado para cada trabalho, publique os relatórios e mantenha a verificação manual por teclado e a compatibilidade conforme a checklist.

Depois da integração, o grupo registra os resultados reais, os links dos artefatos e as três execuções verdes consecutivas previstas no plano. A suíte automatizada dá evidência para o relatório. A contagem dos 50 ou mais casos, os exploratórios e o parecer final seguem a estrutura do documento da entrega.

Consulte também o [guia de início rápido do GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart).
