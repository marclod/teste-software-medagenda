# Análise dos testes de carga e stress com JMeter

- Executor: Marcleidson José Fernandes de Oliveira
- Data da execução: 08/12/2026, das 15h53 às 16h14 (horário de Brasília)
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

Executado em degraus crescentes de 50 até 800 usuários, seguidos de 3 minutos de volta para 50 usuários (15h59 às 16h14).

### 4.1 Resultado por degrau

Os valores abaixo foram extraídos do arquivo `jmeter/resultados/stress.jtl`.

| Degrau | Usuários | Amostras | p95 Horários livres (ms) | p95 Agenda do dia (ms) | p95 Geral (ms) | p95 Login (ms) | Erros (%) | Vazão (req/s) | Situação nas rotas do RNF03 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 (0 a 2 min) | 50 | 2.747 | 6,3 | 7,0 | 10,0 | 100,1 | 0,00% | 22,9 | Atende |
| 2 (2 a 4 min) | 100 | 5.736 | 10,0 | 10,0 | 14,0 | 109,0 | 0,00% | 47,8 | Atende |
| 3 (4 a 6 min) | 200 | 11.407 | 14,0 | 13,0 | 23,0 | 189,2 | 0,00% | 95,1 | Atende |
| 4 (6 a 8 min) | 400 | 22.604 | 200,8 | 153,0 | 215,0 | 1.708,7 | 0,00% | 188,4 | Atende |
| 5 (8 a 10 min) | 600 | 32.604 | 244,0 | 203,6 | 275,0 | 9.200,2 | 0,00% | 271,7 | Atende (login passou de 5 s) |
| 6 (10 a 12 min) | 800 | 36.977 | 730,8 | 664,0 | 949,2 | 16.187,1 | 0,00% | 308,1 | No limite (geral passou de 800 ms e login passou de 16 s) |
| Recuperação (12 a 15 min) | 50 | 4.477 | 7,0 | 7,0 | 10,0 | sem novos logins | 0,00% | 24,2 | Recuperada |

### 4.2 Resumo geral por requisição no stress

Valores do consolidado em `jmeter/relatorios/stress/statistics.json`.

| Requisição | Amostras | Média (ms) | p95 (ms) | Máximo (ms) | Erros (%) | Vazão (req/s) |
|---|---:|---:|---:|---:|---:|---:|
| 01 Login | 800 | 3.283,5 | 12.672,9 | 18.836,0 | 0,00% | 1,2 |
| 02 Painel inicial | 23.469 | 283,2 | 766,0 | 19.489,0 | 0,00% | 26,2 |
| 03 Notificações não lidas | 23.305 | 162,1 | 292,0 | 19.381,0 | 0,00% | 26,1 |
| 04 Médicos ativos | 23.153 | 159,6 | 293,0 | 19.358,0 | 0,00% | 25,9 |
| 05 Horários livres (RNF03) | 22.991 | 195,7 | 421,0 | 19.407,0 | 0,00% | 25,8 |
| 06 Agenda do dia (RNF03) | 22.834 | 182,2 | 368,0 | 19.408,0 | 0,00% | 25,7 |
| Total | 116.552 | 218,0 | 685,0 | 19.489,0 | 0,00% | 129,7 |

### 4.3 Uso de recursos no Docker (docker stats)

| Momento do teste | `medagenda-api-1` (CPU e RAM) | `medagenda-mongo-1` (CPU e RAM) | `medagenda-web-1` (CPU e RAM) |
|---|---|---|---|
| Minuto 8,5 (600 usuários) | 99,77% e 193,4 MiB (1,21%) | 69,42% e 252,4 MiB (1,58%) | 0,00% e 11,16 MiB |
| Minuto 10,5 (800 usuários) | 100,72% e 205,2 MiB (1,29%) | 69,89% e 256,1 MiB (1,61%) | 0,00% e 11,16 MiB |
| Minuto 11,0 (pico em 800 usuários) | 109,71% e 207,7 MiB (1,30%) | 30,61% e 107,4 MiB (0,67%) | 0,00% e 11,16 MiB |
| Minuto 12,5 (recuperação em 50 usuários) | 11,81% e 83,52 MiB (0,52%) | 3,92% e 108,1 MiB (0,68%) | 0,00% e 11,16 MiB |

## 5. Análise final e sugestões para o desenvolvimento

**1. Qual a capacidade da API?**  
Olhando apenas para o RNF03 (horários livres e agenda do dia com p95 abaixo de 800 ms e menos de 1% de erro), a API aguentou até 800 usuários, que foi o maior degrau testado (730,8 ms e 664,0 ms). Porém, o login já passa de 5 segundos a partir de 600 usuários. Pensando no sistema como um todo, o grupo considera 400 usuários simultâneos o limite confortável para uso sem lentidão perceptível.

**2. Qual o ponto de ruptura?**  
Pelo critério definido no plano (erros acima de 5% ou p95 acima de 5 segundos), a ruptura aconteceu por tempo de resposta na rota de login no degrau de 600 usuários, quando o p95 bateu 9,2 segundos. Com 800 usuários o p95 do login subiu para 16,2 segundos, com picos de 19,4 segundos. Pelo critério de erros não houve ruptura: todas as 116.552 requisições voltaram HTTP 200 e nenhum contêiner caiu, porque o timeout de 30 segundos deu conta de segurar a fila.

**3. A API se recuperou depois do pico?**  
Sim, e sem precisar reiniciar nenhum contêiner. Nos três minutos finais, quando a carga caiu de volta para 50 usuários, o p95 das rotas de horários livres e agenda do dia voltou na hora para 7,0 ms, igual ao teste de carga. No `docker stats`, a CPU da API caiu de 109,7% para 11,8% e a memória baixou de 207,7 MiB para 83,5 MiB.

**4. Onde está o gargalo e por quê?**  
O gargalo está na CPU do contêiner da API (`medagenda-api-1`), não na memória nem no banco. No pico do stress a API travou entre 100% e 109,7% de CPU (saturando um núcleo inteiro do Node.js) usando apenas 1,30% de RAM, enquanto o MongoDB ficou entre 30% e 69% de CPU. A primeira rota a piorar foi o login (p95 de 12,7 s no geral e 16,2 s em 800 usuários), seguida pelo painel inicial (p95 de 766 ms). Isso acontece porque a API valida senha com `bcryptjs` em JavaScript puro na thread principal do Node.js. Quando entram 200 usuários novos em 20 segundos, a checagem de senha prende o event loop e coloca na fila todas as outras requisições GET, que acabam esperando até 19,4 segundos.

**5. Que erros apareceram?**  
Não apareceu nenhum erro HTTP. Foram 116.552 amostras e zero falhas. Todo o efeito da sobrecarga virou fila e lentidão, sem derrubar o serviço.

**6. O que o time de desenvolvimento pode melhorar?**
- Trocar o `bcryptjs` em JavaScript puro pelo `bcrypt` nativo em C++ ou por `crypto.scrypt` em worker threads, para parar de travar o event loop do Node.js quando muita gente faz login ao mesmo tempo.
- Rodar a API em mais de uma instância (usando cluster do Node, PM2 ou réplicas no Docker atrás do Nginx), aproveitando todos os núcleos da máquina em vez de ficar preso em um só.
- Criar índices compostos no MongoDB nas consultas mais usadas (`{ medico: 1, inicio: 1, status: 1 }` e `{ paciente: 1, inicio: 1 }`) e colocar um cache curto, de cerca de 30 segundos, em `/api/medicos` e nos contadores de `/api/dashboard`, que foi a segunda rota mais pesada.
- Colocar limite de taxa (rate limiting) no `/api/auth/login` e ajustar o `maxPoolSize` do Mongoose para segurar rajadas muito fortes de acesso.
