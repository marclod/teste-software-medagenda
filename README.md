# MedAgenda · Plano de Testes e Validação

Repositório do grupo para o projeto da disciplina **Teste de Software 2026.2** (Ciências da Computação, UNIFACISA), com o **Prof. Bruno Rafael Araújo Vasconcelos**.

Atuamos como a equipe de qualidade contratada pela **Clínica MedAgenda** para validar o sistema de agendamento e atendimento médico antes do uso com pacientes reais. Aqui ficam os casos de teste, as sessões exploratórias, a matriz de rastreabilidade, os testes de carga e de stress com o JMeter, as evidências de execução e os defeitos encontrados.

> **Regra do projeto:** o sistema é testado **como foi entregue**. Nenhum arquivo dentro de `medagenda/` é alterado. Todo o trabalho do grupo fica em `docs/`, `jmeter/`, `tests/` e `.github/`.

Em 07/12, um ajuste em medagenda/api/src/routes/consultas.js entrou por engano (commit 9c6c610, PR #51) e foi desfeito 50 minutos depois (commit a92b7aa, PR #53). O código de medagenda/ hoje é idêntico ao entregue pelo professor (commit 9ca0430), e nenhuma rodada de teste foi feita nesse intervalo.

## Equipe

| Integrante                             | Matrícula  | Papel principal                                                            |
| -------------------------------------- | ---------- | -------------------------------------------------------------------------- |
| Marcleidson José Fernandes de Oliveira | 2313080114 | Plano, riscos, defeitos, sessões exploratórias, matriz e conclusão         |
| Severino Ferreira da Silva Neto        | 2313080112 | Testes de API, matriz de permissões e PDFs; BDD (Cucumber) e pipeline de CI |
| Caio Victor Bezerra de Medeiros Souto  | 2313080109 | Testes de interface (E2E), acessibilidade, compatibilidade e desempenho     |

## Links

| Item                                        | Link                                                                                                                |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Documento da Primeira Entrega (v1)          | [Abrir documento](https://docs.google.com/document/d/1gPe3ZZ1SKLHZNjUpKB9JfoLutsSivFdgUMcqqpHd0t8/edit?usp=sharing) |
| Documento da Entrega Final                  | [Abrir documento](https://docs.google.com/document/d/1LmzfdOQGix9SQGbk-U1cW8DEZxOb-l1nYuPmnadueJk/edit?usp=sharing) |
| Casos de teste                              | [docs/casos-de-teste](docs/casos-de-teste/README.md)                                                                |
| Sessões exploratórias                       | [docs/exploratorios](docs/exploratorios/)                                                                           |
| Matriz de rastreabilidade                   | [docs/matriz-rastreabilidade.md](docs/matriz-rastreabilidade.md)                                                    |
| Testes de carga e stress (JMeter)           | [jmeter/](jmeter/)                                                                                                  |
| Issues (relatórios de defeito)              | aba **Issues** deste repositório                                                                                    |

## Entregas

| Entrega          | Data           | Conteúdo                                                                                                                                                                                                                       | Status       |
| ---------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| Primeira Entrega | **14/11/2026** | Plano de testes (ISO/IEC/IEEE 29119-3): contexto, escopo, matriz de riscos, abordagem, critérios, ambiente, cronograma, gestão de defeitos e este README                                                                       | Entregue     |
| Entrega Final    | **11/12/2026** | Plano de testes revisado; Parte A (50 ou mais casos com as 4 técnicas); Parte B (2 sessões exploratórias); Parte C (matriz de rastreabilidade); Parte D (teste de carga e teste de stress com o JMeter); referências e conclusão | Em andamento |

As duas entregas são feitas **somente pelo link do documento** no Canvas (opção "URL do site"), com acesso liberado para `bruno.vasconcelos@maisunifacisa.com.br`. Vale a data e a hora da tarefa no Canvas.

### Partes da Entrega Final

| Parte                           | O que entregar                                                                                   | Onde está no repositório                                            |
| ------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Plano de testes revisado        | 8 seções obrigatórias e nota com o que mudou e por quê                                           | Documento da Entrega Final                                          |
| A · Casos de teste              | 50 ou mais casos, cada um com requisito, técnica e resultado esperado verificável                | [docs/casos-de-teste](docs/casos-de-teste/README.md)                |
| B · Sessões exploratórias       | 2 sessões de 45 a 60 minutos, com charter, anotações com horário, achados e novos casos          | [docs/exploratorios](docs/exploratorios/)                           |
| C · Matriz de rastreabilidade   | Uma linha por RF, RN e RNF, casos que verificam cada um e total de cobertura                     | [docs/matriz-rastreabilidade.md](docs/matriz-rastreabilidade.md)    |
| D · JMeter                      | Teste de carga (50 usuários) e teste de stress em degraus, com relatórios HTML e análise         | [jmeter/](jmeter/)                                                  |

## Estrutura do repositório

```
.
├── README.md                     este arquivo
├── medagenda/                    sistema sob teste, exatamente como foi entregue (não alterar)
│   ├── docker-compose.yml
│   ├── api/                      Node.js 20 + Express + Mongoose
│   └── web/                      React 18 + Vite
├── docs/
│   ├── casos-de-teste/           casos CT-xxx no modelo oficial (Parte A)
│   ├── exploratorios/            charters e anotações das sessões (Parte B)
│   ├── matriz-rastreabilidade.md matriz de rastreabilidade (Parte C)
│   ├── evidencias/               prints, vídeos, logs, PDFs e relatórios das rodadas de execução
│   ├── duvidas-especificacao.md  dúvidas sobre a especificação e interpretações adotadas
│   └── automacao-medagenda.md    guia da automação complementar
├── jmeter/                       testes de carga e de stress (Parte D)
│   ├── usuarios.csv              contas usadas pelos usuários virtuais
│   ├── carga.jmx                 plano do teste de carga
│   ├── stress.jmx                plano do teste de stress
│   ├── resultados/               arquivos .jtl gerados nas execuções
│   └── relatorios/               relatórios HTML (carga/ e stress/)
├── tests/                        automação complementar
│   ├── api/                      Jest + Supertest: regras de negócio, permissões e PDFs
│   ├── e2e/                      Playwright com Page Objects (5 fluxos)
│   ├── a11y/                     acessibilidade com axe-core (WCAG 2.1 AA)
│   ├── bdd/                      Cucumber.js com cenários Gherkin em português
│   ├── carga/                    k6 com os limites do RNF03
│   └── utils/                    espera da API e apoio aos testes
└── .github/
    ├── workflows/testes.yml      pipeline: sobe o sistema, roda o seed e executa a automação
    └── ISSUE_TEMPLATE/           modelo de relatório de defeito
```

## Pré-requisitos

- Docker Desktop (Windows ou macOS) ou Docker Engine com Compose (Linux)
- Java 21 LTS (Temurin) e Apache JMeter 5.6.3, para a Parte D
- Chrome ou Firefox atualizados
- Node.js 20 ou superior, só para a automação complementar
- Pelo menos 8 GB de RAM e 10 GB livres em disco

## Como subir o MedAgenda

```bash
cd medagenda
docker compose up --build -d
```

| Serviço       | Endereço                            |
| ------------- | ----------------------------------- |
| Interface web | http://localhost:8080               |
| API REST      | http://localhost:3000/api           |
| Saúde da API  | http://localhost:3000/api/saude     |
| MongoDB       | mongodb://localhost:27017/medagenda |

Antes de **cada rodada de testes** e de **cada execução do JMeter**, volte os dados ao estado inicial:

```bash
docker compose exec api npm run seed
```

Comandos úteis: `docker compose ps`, `docker compose logs -f api`, `docker compose down` (para) e `docker compose down -v` (para e apaga o banco).

## Contas de teste

| Perfil                 | E-mail                      | Senha           | Uso nos testes                             |
| ---------------------- | --------------------------- | --------------- | ------------------------------------------ |
| Administrador          | admin@medagenda.dev         | Admin@2026      | contas, relatórios, financeiro             |
| Médica (Clínica Geral) | helena.costa@medagenda.dev  | Medico@2026     | seg a sex, 08h às 12h e 14h às 18h, 30 min |
| Médico (Cardiologia)   | ricardo.alves@medagenda.dev | Medico@2026     | ter e qui, 08h às 17h, 40 min              |
| Médica (Pediatria)     | marina.duarte@medagenda.dev | Medico@2026     | seg, qua e sex, 13h às 18h, 20 min         |
| Secretária             | joana.lima@medagenda.dev    | Secretaria@2026 | recepção                                   |
| Secretário             | pedro.santos@medagenda.dev  | Secretaria@2026 | conta desativada (RN04)                    |
| Paciente               | ana.souza@email.dev         | Paciente@2026   | 3 consultas futuras (RN09)                 |
| Paciente               | carlos.lima@email.dev       | Paciente@2026   | particular, histórico                      |
| Paciente               | fernanda.rocha@email.dev    | Paciente@2026   | convênio, falta registrada                 |
| Paciente               | luiza.costa@email.dev       | Paciente@2026   | particular, alergia                        |

Somente dados fictícios. Nunca cadastrar dados reais de pessoas.

## Testes de carga e de stress (JMeter)

Os planos ficam na pasta `jmeter/` e seguem o guia passo a passo do documento da Entrega Final (seção 3.6). Rode o JMeter **somente contra o MedAgenda local**, sempre pelo terminal (modo sem interface), e rode o seed antes de cada execução.

| Teste  | Cenário                                                                                                        | Duração |
| ------ | -------------------------------------------------------------------------------------------------------------- | ------- |
| Carga  | 50 usuários, ramp-up de 60 s, login uma vez e depois painel, notificações, médicos, horários livres e agenda do dia, com pausas de 1 a 3 s | 5 min   |
| Stress | Mesmo roteiro em degraus de 50, 100, 200, 400, 600 e 800 usuários a cada 2 minutos, e depois 3 minutos com 50 usuários (recuperação) | 15 min  |

Critérios: o RNF03 é atendido com p95 abaixo de 800 ms e menos de 1% de erros nas requisições de horários livres e agenda do dia. O ponto de ruptura é o degrau em que os erros passam de 5% ou o p95 passa de 5 segundos.

No Windows (PowerShell), dentro da pasta `jmeter/`:

```powershell
# Teste de carga
C:\ferramentas\apache-jmeter-5.6.3\bin\jmeter.bat -n -t carga.jmx -l resultados\carga.jtl -f -e -o relatorios\carga "-Jjmeter.reportgenerator.overall_granularity=5000"

# Teste de stress (em outro terminal, deixe o docker stats aberto durante o teste)
C:\ferramentas\apache-jmeter-5.6.3\bin\jmeter.bat -n -t stress.jmx -l resultados\stress.jtl -f -e -o relatorios\stress "-Jjmeter.reportgenerator.overall_granularity=10000"
```

No macOS e no Linux, dentro da pasta `jmeter/`:

```bash
~/ferramentas/apache-jmeter-5.6.3/bin/jmeter -n -t carga.jmx -l resultados/carga.jtl -f -e -o relatorios/carga -Jjmeter.reportgenerator.overall_granularity=5000
~/ferramentas/apache-jmeter-5.6.3/bin/jmeter -n -t stress.jmx -l resultados/stress.jtl -f -e -o relatorios/stress -Jjmeter.reportgenerator.overall_granularity=10000
```

Os relatórios ficam em `jmeter/relatorios/carga/index.html` e `jmeter/relatorios/stress/index.html`.

## Automação complementar

Além do que a Entrega Final pede, o grupo mantém uma suíte automatizada que serviu de apoio na execução dos casos. Rode os comandos **a partir da raiz do repositório** com o MedAgenda em execução. As suítes de Node.js usam os arquivos `package-lock.json` de suas próprias pastas.

```bash
# API, permissões e PDFs com a seleção do CI
npm ci --prefix tests/api && CI=true npm test --prefix tests/api

# E2E e acessibilidade (Chromium e Firefox, com os navegadores do Playwright instalados)
npm ci --prefix tests/e2e && npm test --prefix tests/e2e
npm ci --prefix tests/a11y && npm test --prefix tests/a11y

# BDD com a seleção do CI
npm ci --prefix tests/bdd && CI=true npm test --prefix tests/bdd

# Desempenho com k6 (50 usuários, p95 < 800 ms, erros < 1%)
k6 run tests/carga/carga-agenda.js
```

O [guia de automação](docs/automacao-medagenda.md) descreve os relatórios e as falhas conhecidas. A cada push, o workflow `.github/workflows/testes.yml` sobe o sistema, roda o seed, executa as suítes e guarda os relatórios como artefatos.

Regras da suíte:

- cada teste garante suas pré-condições, utilizando os dados iniciais do seed e criando registros pela API quando necessário, sem depender da ordem ou dos resultados de outros testes;
- datas são calculadas no próprio teste (ex.: "a próxima terça-feira"), nunca fixas no código;
- o fuso dos testes é `America/Sao_Paulo` (`TZ=America/Sao_Paulo`);
- o seed roda antes de cada execução da suíte.

## Convenções

| Item               | Padrão                                                                              | Exemplo                                                          |
| ------------------ | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Caso de teste      | `CT-xxx` com requisito, técnica, resultado esperado, resultado obtido e evidência   | CT-021 · RN07 · partição de equivalência                         |
| Sessão exploratória | `SE-xx` com charter "Explorar ... usando ... para descobrir ..."                   | SE-01 · assistente virtual                                       |
| Defeito            | issue `DEF-xxx · o quê + onde + quando`                                             | DEF-004 · Paciente cancela consulta a 13h do horário pelo portal |
| Labels de defeito  | `severidade: critica/alta/media/baixa`, `prioridade: alta/media/baixa`, `req: RNxx` | `severidade: alta` `req: RN12`                                   |
| Branches           | `tipo/descricao`                                                                    | `testes/api-agendamento`                                         |
| Commits            | Conventional Commits (`tipo(escopo): descrição`)                                    | `test(api): adiciona casos de valor limite da RN12`              |

Toda falha de execução vira uma issue com os campos definidos na gestão de defeitos do plano de testes: passos, resultado esperado (citando a regra), resultado obtido, severidade, prioridade, frequência e evidência.

## Cronograma

| Período       | Atividades                                                                                                          | Marco                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| 09/11 a 13/11 | Ambiente, repositório, README, plano de testes e riscos                                                             | **14/11: Primeira Entrega** |
| 16/11 a 20/11 | Projeto dos casos, cenários Gherkin, matriz de rastreabilidade, base da automação e do CI                           | Casos revisados             |
| 23/11 a 27/11 | Rodada 1 de execução (interface e API, todos os perfis), sessões exploratórias, registro de defeitos, testes de API | Rodada 1 concluída          |
| 30/11 a 07/12 | Fluxos E2E, PDFs, BDD, acessibilidade, pipeline, rodada 2 e retestes                                                | Execução concluída          |
| 08/12 a 10/12 | Parte D com o JMeter (carga e stress), revisão do plano, matriz, exploratórias, referências e conclusão             | Congelamento em 10/12       |
| 11/12         | Cópia do documento completada e novo link enviado no Canvas                                                         | **11/12: Entrega Final**    |

## Referências

- _Projeto MedAgenda · Entrega Final_ (modelo oficial da disciplina)
- _Guia de como rodar o projeto MedAgenda_
- [ISO/IEC/IEEE 29119-3: documentação de teste](https://www.iso.org/standard/79429.html)
- [Apache JMeter](https://jmeter.apache.org/) · [Getting Started](https://jmeter.apache.org/usermanual/get-started.html) · [Generating Report Dashboard](https://jmeter.apache.org/usermanual/generating-dashboard.html) · [Component Reference](https://jmeter.apache.org/usermanual/component_reference.html)
- [Eclipse Temurin (Java 21)](https://adoptium.net/)
- [Jest](https://jestjs.io/docs/getting-started) · [Supertest](https://github.com/ladjs/supertest)
- [Playwright](https://playwright.dev/docs/intro) · [Page Object Models](https://playwright.dev/docs/pom) · [Testes de acessibilidade](https://playwright.dev/docs/accessibility-testing)
- [Cucumber.js](https://github.com/cucumber/cucumber-js) · [Referência Gherkin](https://cucumber.io/docs/gherkin/reference/)
- [k6](https://grafana.com/docs/k6/latest/) · [Thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/)
- [axe-core](https://github.com/dequelabs/axe-core) · [WCAG 2.1](https://www.w3.org/TR/WCAG21/)
- [GitHub Actions](https://docs.github.com/en/actions) · [Docker Compose](https://docs.docker.com/compose/)
