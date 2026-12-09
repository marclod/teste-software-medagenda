# CT-017: complemento dos passos 3 e 4

Executado em 09/12/2026, pela API (http://localhost:3000/api), com a conta `joana.lima@medagenda.dev` (secretária). As chamadas foram feitas por um script Node temporário, fora do repositório. O status de antes e de depois vem de um `GET /api/consultas/:id` feito logo antes e logo depois de cada PATCH.

## Preparação

- Seed: `docker compose exec api npm run seed`, das 17:33:22 às 17:33:23. Resultado: "Seed: 3 médicos, 10 pacientes, 194 consultas".
- Depois do seed, as consultas de hoje (09/12) eram 6: 5 REALIZADA e 1 EM_ATENDIMENTO. Nenhuma estava AGENDADA ou CONFIRMADA com horário já passado.
- Para o passo 4, a secretária agendou uma consulta para 17:40 de hoje (primeiro horário livre, com a Dra. Marina Duarte) e a chamada de falta foi feita depois das 17:40.

## Passo 3: confirmar e cancelar uma consulta Confirmada, com motivo

Consulta `6b19bb1315674b521df7e042` (14/12/2026, 10:00).

| Hora | Método e rota | HTTP | Status antes | Status depois |
|---|---|---|---|---|
| 17:33:55 | PATCH /api/consultas/6b19bb1315674b521df7e042/confirmar | 200 | AGENDADA | CONFIRMADA |
| 17:33:56 | PATCH /api/consultas/6b19bb1315674b521df7e042/cancelar, com o motivo "Cancelamento solicitado pelo paciente (teste CT-017)" | 200 | CONFIRMADA | CANCELADA |

O motivo ficou gravado na consulta (`motivoCancelamento`). Resultado: conforme o esperado.

## Passo 4: registrar falta depois do horário

Consulta `6b19bb3422dc32208e98b0f8` (09/12/2026, 17:40, Dra. Marina Duarte, paciente Ana Beatriz Souza).

| Hora | Método e rota | HTTP | Status antes | Status depois |
|---|---|---|---|---|
| 17:33:56 | POST /api/consultas | 201 | (nova) | AGENDADA |
| 17:33:56 | PATCH /api/consultas/6b19bb3422dc32208e98b0f8/falta (controle, antes do horário) | 422 | AGENDADA | AGENDADA |
| 17:40:05 | PATCH /api/consultas/6b19bb3422dc32208e98b0f8/falta | 200 | AGENDADA | FALTOU |

Na chamada de controle a API respondeu "Só é possível registrar falta depois do horário da consulta". Depois das 17:40, a falta foi aceita. Resultado: conforme o esperado.

## Conclusão

Os passos 3 e 4 retornaram HTTP 200 e atualizaram o status como a RN11 prevê. O CT-017 continua Passou.
