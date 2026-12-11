# Análise dos testes de carga e stress com JMeter

- Executor: Marcleidson José Fernandes de Oliveira
- Data da execução: carga em 08/12/2026 (15h53 às 15h58) e stress em 09/12/2026 (18h27 às 18h42), horário de Brasília
- Sistema testado: MedAgenda local rodando no Docker, sem nenhuma alteração na pasta `medagenda/` e com o seed rodado antes de cada teste (3 médicos, 10 pacientes e 194 consultas)

## 1. Ambiente usado nos testes

| Componente | Configuração da máquina |
|---|---|
| Processador | AMD Ryzen 5 5600G with Radeon Graphics (6 núcleos e 12 threads) |
| Memória RAM | 32 GB (31,9 GB utilizáveis) |
| Sistema operacional | Windows 11 Pro (10.0.26100) |
| Java | OpenJDK 21.0.13.1 LTS (Eclipse Temurin) |
| Apache JMeter | 5.6.3 (rodado pelo terminal, fora da interface gráfica) |
| Docker | Docker 29.10.1 e Docker Compose v5.8.1 |

## 2. Cenários executados

| Teste | Arquivo | Usuários virtuais | Ramp-up | Duração | Pausa entre requisições | Relatório HTML |
|---|---|---|---|---|---|---|
| Carga (RNF03) | `jmeter/carga.jmx` | 50 simultâneos | 60 s | 5 min | 1 a 3 s (Uniform Random Timer) | `jmeter/relatorios/carga/index.html` |
| Stress em degraus | `jmeter/stress.jmx` | 50, 100, 200, 400, 600, 800 e volta para 50 | 20 s por degrau | 15 min | 1 a 3 s (Uniform Random Timer) | `jmeter/relatorios/stress/index.html` |

## 3. Resultado do teste de carga

Executado com 50 usuários simultâneos por 5 minutos (15h53 às 15h58).

| Requisição | Usuários | Amostras | Média (ms) | p95 (ms) | Erros (%) | Vazão (req/s) | RNF03 |
|---|---:|---:|---:|---:|---:|---:|---|
| 01 Login | 50 | 50 | 67,2 | 81,4 | 0,00% | 0,87 | não se aplica |
| 02 Painel inicial | 50 | 1.356 | 9,1 | 14,0 | 0,00% | 4,58 | não se aplica |
| 03 Notificações não lidas | 50 | 1.345 | 3,8 | 5,0 | 0,00% | 4,58 | não se aplica |
| 04 Médicos ativos | 50 | 1.335 | 4,2 | 6,0 | 0,00% | 4,57 | não se aplica |
| 05 Horários livres (RNF03) | 50 | 1.322 | 5,2 | 7,0 | 0,00% | 4,56 | Atende |
| 06 Agenda do dia (RNF03) | 50 | 1.313 | 5,1 | 8,0 | 0,00% | 4,56 | Atende |
| Total | 50 | 6.721 | 6,0 | 10,0 | 0,00% | 22,61 | Atende |

Conclusão sobre o RNF03: a API passou com sobra. Com 50 usuários simultâneos durante 5 minutos, a rota de horários livres ficou com p95 em 7,0 ms e a agenda do dia ficou em 8,0 ms. O limite do requisito é 800 ms com menos de 1% de erro, e o teste terminou sem nenhuma falha (0,00% de erros).

## 4. Resultado do teste de stress

Executado em degraus crescentes de 50 até 800 usuários, seguidos de 3 minutos de volta para 50 usuários (09/12/2026, 18h27 às 18h42).

### 4.1 Resultado por degrau

Os valores abaixo foram extraídos do arquivo `jmeter/resultados/stress.jtl`.

| Degrau | Usuários | Amostras | p95 Horários livres (ms) | p95 Agenda do dia (ms) | p95 Geral (ms) | p95 Login (ms) | Erros (%) | Vazão (req/s) | Situação nas rotas do RNF03 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 (0 a 2 min) | 50 | 2.756 | 7,0 | 7,0 | 12,0 | 120,5 | 0,00% | 23,0 | Atende |
| 2 (2 a 4 min) | 100 | 5.775 | 7,0 | 7,0 | 10,0 | 79,9 | 0,00% | 48,1 | Atende |
| 3 (4 a 6 min) | 200 | 11.497 | 9,3 | 9,0 | 19,0 | 148,0 | 0,00% | 95,8 | Atende |
| 4 (6 a 8 min) | 400 | 22.810 | 113,0 | 99,8 | 137,5 | 459,3 | 0,00% | 190,1 | Atende |
| 5 (8 a 10 min) | 600 | 33.727 | 189,0 | 170,0 | 216,0 | 4.940,2 | 0,00% | 281,1 | Atende (login perto de 5 s) |
| 6 (10 a 12 min) | 800 | 42.272 | 237,8 | 222,0 | 306,0 | 10.770,1 | 0,00% | 352,4 | Atende (login passou de 10 s) |
| Recuperação (12 a 15 min) | 50 | 4.452 | 6,0 | 7,0 | 9,0 | sem novos logins | 0,00% | 25,0 | Recuperada |

### 4.2 Resumo geral por requisição no stress

Valores do consolidado em `jmeter/relatorios/stress/statistics.json`.

| Requisição | Amostras | Média (ms) | p95 (ms) | Máximo (ms) | Erros (%) | Vazão (req/s) |
|---|---:|---:|---:|---:|---:|---:|
| 01 Login | 800 | 2.007,0 | 8.895,4 | 11.432,0 | 0,00% | 1,3 |
| 02 Painel inicial | 24.808 | 116,2 | 363,0 | 11.600,0 | 0,00% | 27,7 |
| 03 Notificações não lidas | 24.661 | 76,1 | 145,0 | 11.505,0 | 0,00% | 27,6 |
| 04 Médicos ativos | 24.505 | 66,0 | 146,0 | 11.489,0 | 0,00% | 27,5 |
| 05 Horários livres (RNF03) | 24.336 | 83,8 | 194,0 | 11.597,0 | 0,00% | 27,4 |
| 06 Agenda do dia (RNF03) | 24.179 | 74,5 | 174,0 | 11.516,0 | 0,00% | 27,3 |
| Total | 123.289 | 95,9 | 132,0 | 11.600,0 | 0,00% | 137,2 |

### 4.3 Uso de recursos no Docker (docker stats)

Os minutos são contados a partir do primeiro registro do stress (18:27:43). As amostras saíram de `resultados/docker-stats-stress.txt`, e a das 18:39:47 é o print `docker-stats-pico.png`.

| Amostra | Minuto | Cenário | `medagenda-api-1` (CPU / RAM) | `medagenda-mongo-1` (CPU / RAM) | `medagenda-web-1` (CPU / RAM) |
| :--- | :---: | :--- | :--- | :--- | :--- |
| 18:36:26 | 8,7 | 600 usuários | 75,39% / 168,7 MiB (1,06%) | 21,59% / 306,5 MiB (1,92%) | 0,00% / 12,18 MiB (0,08%) |
| 18:37:59 | 10,3 | 800 usuários | 101,81% / 196,4 MiB (1,23%) | 21,10% / 311,5 MiB (1,96%) | 0,00% / 12,18 MiB (0,08%) |
| 18:38:30 | 10,8 | 800 usuários | 89,85% / 226,7 MiB (1,42%) | 25,59% / 312,4 MiB (1,96%) | 0,00% / 12,18 MiB (0,08%) |
| 18:39:02 | 11,3 | 800 usuários (pico no log) | 104,23% / 207,2 MiB (1,30%) | 83,35% / 312,6 MiB (1,96%) | 0,00% / 12,18 MiB (0,08%) |
| 18:39:47 | 12,1 | Fechamento de 800 (`docker-stats-pico.png`) | 107,50% / 203,8 MiB (1,28%) | 86,51% / 313,6 MiB (1,97%) | 0,00% / 12,18 MiB (0,08%) |
| 18:40:04 | 12,3 | Recuperação (50 usuários) | 10,83% / 137 MiB (0,86%) | 2,62% / 313 MiB (1,97%) | 0,00% / 12,18 MiB (0,08%) |

## 5. Análise final e sugestões para o desenvolvimento

**1. Qual a capacidade da API?**  
Olhando apenas para o RNF03 (horários livres e agenda do dia com p95 abaixo de 800 ms e menos de 1% de erro), a API aguentou até 800 usuários, que foi o maior degrau testado (237,8 ms e 222,0 ms). Porém, o login encostou no limite de 5 segundos em 600 usuários (4.940,2 ms) e passou de 10 segundos em 800 usuários (10.770,1 ms). Pensando no sistema como um todo, o grupo considera 400 usuários simultâneos o limite confortável para uso sem lentidão perceptível, já que nesse degrau o login ficou em 459,3 ms.

**2. Qual o ponto de ruptura?**  
Pelo critério definido no plano (erros acima de 5% ou p95 acima de 5 segundos), a ruptura aconteceu por tempo de resposta na rota de login no degrau de 800 usuários, quando o p95 bateu 10,8 segundos, com picos de 11,6 segundos. No degrau anterior, de 600 usuários, o login já ficou no limite, com p95 de 4,9 segundos. Pelo critério de erros não houve ruptura: todas as 123.289 requisições voltaram HTTP 200 e nenhum contêiner caiu, porque o timeout de 30 segundos deu conta de segurar a fila.

**3. A API se recuperou depois do pico?**  
Sim, e sem precisar reiniciar nenhum contêiner. Nos três minutos finais, quando a carga caiu de volta para 50 usuários, o p95 das rotas de horários livres e agenda do dia voltou na hora para 6,0 ms e 7,0 ms, igual ao teste de carga. No `docker stats`, a CPU da API caiu do pico de 107,50% (print das 18:39:47) para 10,83%, e a memória baixou de 226,7 MiB para 137 MiB.

**4. Onde está o gargalo e por quê?**  
O gargalo está na CPU do contêiner da API (`medagenda-api-1`), não na memória. No fim do degrau de 800 usuários a API chegou a 104,23% de CPU às 18:39:02 e a 107,50% no print das 18:39:47, saturando um núcleo inteiro do Node.js, enquanto a RAM ficou entre 1,23% e 1,42% nas amostras da tabela. Nesse mesmo trecho o MongoDB subiu para 83,35% e 86,51% de CPU. A primeira rota a piorar foi o login (p95 de 8,9 s no geral e 10,8 s em 800 usuários), seguida pelo painel inicial (p95 de 363 ms). Isso acontece porque a API valida senha com `bcryptjs` em JavaScript puro na thread principal do Node.js. Quando entram 200 usuários novos em 20 segundos, a checagem de senha prende o event loop e coloca na fila todas as outras requisições GET, que acabam esperando até 11,6 segundos.

**5. Que erros apareceram?**  
Não apareceu nenhum erro HTTP. Foram 123.289 amostras e zero falhas. Todo o efeito da sobrecarga virou fila e lentidão, sem derrubar o serviço.

**6. O que o time de desenvolvimento pode melhorar?**  
É preciso mudar alguma coisa para o desempenho melhorar? No curto prazo, não. Com os 50 usuários do RNF03 a API respondeu muito abaixo de 800 ms, então antes de liberar o sistema a prioridade é corrigir os 5 defeitos críticos funcionais e de privacidade. No médio prazo, se a clínica crescer ou tiver rajadas de login ao mesmo tempo, vale fazer estas quatro mudanças:
- Trocar o `bcryptjs` em JavaScript puro pelo `bcrypt` nativo em C++ ou por `crypto.scrypt` em worker threads, para parar de travar o event loop do Node.js quando muita gente faz login ao mesmo tempo.
- Rodar a API em mais de uma instância (usando cluster do Node, PM2 ou réplicas no Docker atrás do Nginx), aproveitando todos os núcleos da máquina em vez de ficar preso em um só.
- Criar índices compostos no MongoDB nas consultas mais usadas (`{ medico: 1, inicio: 1, status: 1 }` e `{ paciente: 1, inicio: 1 }`) e colocar um cache curto, de cerca de 30 segundos, em `/api/medicos` e nos contadores de `/api/dashboard`, que foi a segunda rota mais pesada.
- Colocar limite de taxa (rate limiting) no `/api/auth/login` e ajustar o `maxPoolSize` do Mongoose para segurar rajadas muito fortes de acesso.
