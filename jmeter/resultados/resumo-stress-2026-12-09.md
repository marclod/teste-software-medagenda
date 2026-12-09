# Resumo da execucao de stress (09/12/2026)

- Inicio do stress (primeiro timeStamp): 09/12/2026 18:27:43
- Fim do stress (ultimo timeStamp): 09/12/2026 18:42:42
- Total de amostras: 123.289
- Total de erros: 0 (0,00%)

## 1. Resultado por degrau

| Degrau | Usuarios | Amostras | p95 Horarios livres (ms) | p95 Agenda do dia (ms) | p95 Geral (ms) | p95 Login (ms) | Erros (%) | Vazao (req/s) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 (0 a 2 min) | 50 | 2.756 | 7,0 | 7,0 | 12,0 | 120,5 | 0,00% | 23,0 |
| 2 (2 a 4 min) | 100 | 5.775 | 7,0 | 7,0 | 10,0 | 79,9 | 0,00% | 48,1 |
| 3 (4 a 6 min) | 200 | 11.497 | 9,3 | 9,0 | 19,0 | 148,0 | 0,00% | 95,8 |
| 4 (6 a 8 min) | 400 | 22.810 | 113,0 | 99,8 | 137,5 | 459,3 | 0,00% | 190,1 |
| 5 (8 a 10 min) | 600 | 33.727 | 189,0 | 170,0 | 216,0 | 4.940,2 | 0,00% | 281,1 |
| 6 (10 a 12 min) | 800 | 42.272 | 237,8 | 222,0 | 306,0 | 10.770,1 | 0,00% | 352,4 |
| Recuperacao (12 a 15 min) | 50 | 4.452 | 6,0 | 7,0 | 9,0 | sem novos logins | 0,00% | 25,0 |

## 2. Consolidado por requisicao (statistics.json)

| Requisicao | Amostras | Media (ms) | p95 (ms) | Maximo (ms) | Erros (%) | Vazao (req/s) |
|---|---:|---:|---:|---:|---:|---:|
| 01 Login | 800 | 2.007,0 | 8.895,4 | 11.432,0 | 0,00% | 1,3 |
| 02 Painel inicial | 24.808 | 116,2 | 363,0 | 11.600,0 | 0,00% | 27,7 |
| 03 Notificações não lidas | 24.661 | 76,1 | 145,0 | 11.505,0 | 0,00% | 27,6 |
| 04 Médicos ativos | 24.505 | 66,0 | 146,0 | 11.489,0 | 0,00% | 27,5 |
| 05 Horários livres (RNF03) | 24.336 | 83,8 | 194,0 | 11.597,0 | 0,00% | 27,4 |
| 06 Agenda do dia (RNF03) | 24.179 | 74,5 | 174,0 | 11.516,0 | 0,00% | 27,3 |
| Total | 123.289 | 95,9 | 132,0 | 11.600,0 | 0,00% | 137,2 |

## 3. Erros registrados

Nenhum erro HTTP foi registrado durante o teste.

## 4. Uso de recursos no Docker (docker stats)

| Momento | Hora real | Minuto | medagenda-api-1 (CPU e RAM) | medagenda-mongo-1 (CPU e RAM) | medagenda-web-1 (CPU e RAM) |
|---|---|---:|---|---|---|
| Minuto 8,5 (600 usuarios) | 18:36:26 | 8,7 | 75,39% e 168,7MiB (1,06%) | 21,59% e 306,5MiB (1,92%) | 0,00% e 12,18MiB (0,08%) |
| Minuto 10,5 (800 usuarios) | 18:37:59 | 10,3 | 101,81% e 196,4MiB (1,23%) | 21,10% e 311,5MiB (1,96%) | 0,00% e 12,18MiB (0,08%) |
| Minuto 11,0 (pico em 800 usuarios) | 18:38:30 | 10,8 | 89,85% e 226,7MiB (1,42%) | 25,59% e 312,4MiB (1,96%) | 0,00% e 12,18MiB (0,08%) |
| Minuto 12,5 (recuperacao em 50 usuarios) | 18:40:04 | 12,3 | 10,83% e 137MiB (0,86%) | 2,62% e 313MiB (1,97%) | 0,00% e 12,18MiB (0,08%) |

Pico absoluto de CPU na API: 18:39:02 (minuto 11,3), com 104,23% e 207,2MiB (1,30%) e mongo em 83,35% e 312,6MiB (1,96%).
