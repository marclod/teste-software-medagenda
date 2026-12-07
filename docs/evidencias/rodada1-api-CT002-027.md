# Evidências — Rodada 1 de Execução (API REST · CT-002 a CT-027)

- **Executor:** Marcleidson José Fernandes de Oliveira (M)
- **Data e hora da rodada:** `07/12/2026 10:41:51` a `10:48:21` (`TZ=America/Sao_Paulo`)
- **Ambiente:** Windows 11 · Docker `29.10.1` · Docker Compose `v5.8.1` · Node.js `v22.16.0` · `medagenda/` intocada (commit `9ca0430`)
- **Seed antes da rodada:** `07/12/2026 10:36:09 -03:00` → `Seed: 3 médicos, 10 pacientes, 197 consultas`
- **Seed após a rodada:** `07/12/2026 10:48:25 -03:00` → `Seed: 3 médicos, 10 pacientes, 197 consultas`
- **Saúde da API:** `GET http://localhost:3000/api/saude` → `200 {"status":"ok","servico":"medagenda-api"}`

## Resumo da Rodada 1 (26 casos executados: CT-002 a CT-027)

- **Passaram:** 6 (`CT-002`, `CT-003`, `CT-004`, `CT-006`, `CT-009`, `CT-017`)
- **Falharam:** 20 (`CT-005`, `CT-007`, `CT-008`, `CT-010`, `CT-011`, `CT-012`, `CT-013`, `CT-014`, `CT-015`, `CT-016`, `CT-018`, `CT-019`, `CT-020`, `CT-021`, `CT-022`, `CT-023`, `CT-024`, `CT-025`, `CT-026`, `CT-027`)
- **Todas as 10 hipóteses C.1 da faixa M foram confirmadas**, além de **5 defeitos adicionais** descobertos na execução (`RN03` troca de senha fraca, `RN05` CPF duplicado, `RN07` data passada, `RN15` marcar todas como lidas só marca 10, `RN19` PDF de relatório de consultas em UTC).

---

## Registro detalhado por caso

| ID | Req. | Situação | Horário | Resumo do resultado obtido |
|---|---|---|---|---|
| CT-002 | RN01 | **Passou** | 10:41:52 | 2º ADMIN → `400`; 1ª conta da ficha → `201`; 2ª conta na mesma ficha → `409` ("Esta ficha já tem uma conta de acesso"). |
| CT-003 | RN02 | **Passou** | 10:41:52 | 1º cadastro → `201`; 2º com e-mail em MAIÚSCULAS → `409` ("E-mail já cadastrado"); login em MAIÚSCULAS → `200`. |
| CT-004 | RN03 | **Passou** | 10:41:52 | `Ab12345` (7 chars) → `400`; sem maiúscula → `400`; sem minúscula → `400`; sem número → `400`; `Ab123456` (8 chars) → `201`; redefinição fraca → `400`. |
| CT-005 | RN03/RN04/RF14 | **Falhou** | 10:41:53 | Senha atual errada → `400`; **nova senha `"fraca"` → `204` (DEFEITO: aceitou senha fraca na troca própria)**; autodesativação do admin → `422`. |
| CT-006 | RN05 | **Passou** | 10:41:53 | Nome 2 chars → `400`; 3 chars → `201`; 120 chars → `201`; 121 chars → `400`. |
| CT-007 | RN05 | **Falhou** | 10:41:53 | **CPF com DV inválido (`94786195350`) → `201` (DEFEITO C.1)**; **CPF duplicado → `201` (DEFEITO adicional, esperado `409`)**; telefone `"12345"` → `400`; campos vazios `{}` → `400`. |
| CT-008 | RN05 | **Falhou** | 10:41:53 | Nascimento hoje (`2026-12-07`) → `201`; **nascimento amanhã (`2026-12-08`) → `201` (DEFEITO C.1, esperado `400`)**. |
| CT-009 | RN06 | **Passou** | 10:41:53 | CRM `PB-ABC` → `400`; valor `0` → `400`; duração `25` → `400`; bloco `14:00–12:00` → `400`; válido → `201`. |
| CT-010 | RN07 | **Falhou** | 10:41:53 / 10:48:21 | Dr. Ricardo na próxima segunda (`2026-12-14 09:00`) → `422` ("Horário fora da agenda do médico"); **data passada (`2026-12-06 10:00`) com médico que atende no dia → `201` (DEFEITO adicional, esperado `422`)**. |
| CT-011 | RN07 | **Falhou** | 10:41:53 | `08:59` → `422`; `09:30` (fim `10:00`) → `201`; **`09:31` (fim `10:01` > bloco `10:00`) → `201` (DEFEITO C.1, esperado `422`)**. |
| CT-012 | RN07 | **Falhou** | 10:41:53 | 1ª `09:00` → `201`; sobreposição total `09:00` → `409`; **sobreposição parcial `09:15` → `201` (DEFEITO C.1, esperado `409`)**; cancelamento → `200` e reagendamento `09:00` → `201`. |
| CT-013 | RN08 | **Falhou** | 10:41:53 | **Portal `1h59` (119 min) → `201` (DEFEITO C.1, esperado `422`)**; portal `2h00` → `201`; portal `2h01` → `201`; recepção `30 min` → `201`. |
| CT-014 | RN09 | **Falhou** | 10:41:54 | 1ª–3ª → `201`; 4ª com 3 `AGENDADA` → `422`; após confirmar 1ª (`CONFIRMADA`), **4ª consulta → `201` (DEFEITO C.1, esperado `422`)**. |
| CT-015 | RN10 | **Falhou** | 10:41:54 | R1 sem anterior → `422`; **R2 apenas `AGENDADA` anterior → `201` com `valor: 0` (DEFEITO C.1, esperado `422`)**; R3 outro médico → `422`; R4 realizada mesmo médico ≤ 30d → `201`, `valor: 0`. |
| CT-016 | RN10 | **Falhou** | 10:41:54 | Primeira consulta Dra. Helena → `201`, `valor: 200`; retorno ≤ 30d → `201`, `valor: 0`; retorno > 30d da realizada (`2026-12-28`, 32 dias após `26/11`) → **`201` por efeito cascata do defeito da RN10** (considerou a consulta `AGENDADA` criada no CT-015 em `08/12`). |
| CT-017 | RN11 | **Passou** | 10:41:54 | Consulta de hoje (`6b16b648e4403477877047b0`): confirmar `200` → iniciar `200` → prontuário `200` → finalizar `200` (`REALIZADA`); cancelar `AGENDADA` → `200` (`CANCELADA`). |
| CT-018 | RN11 | **Falhou** | 10:41:54 | **`REALIZADA → cancelar` → `200` (DEFEITO C.1)**; `REALIZADA → confirmar` → `422`; `CANCELADA → confirmar` → `422`; **`FALTOU → cancelar` → `200` (DEFEITO C.1)**. |
| CT-019 | RN11 | **Falhou** | 10:41:54 | Falta antes do horário → `422`; **iniciar atendimento em consulta de `hoje + 4 dias` → `200` (DEFEITO C.1, esperado `422`)**; finalizar sem diagnóstico → `422`. |
| CT-020 | RN12 | **Falhou** | 10:41:55 | **Paciente cancela a `23h59` → `200` (DEFEITO C.1, esperado `422`)**; paciente cancela a `>24h` → `200`; recepção cancela a `5h` → `200`. |
| CT-021 | RN13/RNF02 | **Falhou** | 10:41:55 | Prontuário em `AGENDADA` → `422`; **outro médico (`ricardo.alves`) registra prontuário em consulta de terceiro → `200` (DEFEITO C.1 CRÍTICO, esperado `403`)**. |
| CT-022 | RN13 | **Falhou** | 10:41:55 | **`atestadoDias: -1` → `200` (DEFEITO C.1, esperado `400`)**; `0` → `200`; `15` → `200`; `16` → `400`. |
| CT-023 | RN15/RF12 | **Falhou** | 10:45:03 | Após restart da API (`enviarLembretes()`), a consulta **cancelada** (`6b16b7a4086de44ebdef6f25`, `13:41`) **recebeu notificação `LEMBRETE`** (`6b16b85fad9172acb3975237`) junto com a consulta ativa (`6b16b7a4086de44ebdef6f42`, `15:41`) **(DEFEITO C.1)**. |
| CT-024 | RN15/RF11 | **Falhou** | 10:41:56 | Contagem inicial = `12`; após `PATCH /api/notificacoes/lidas` (`200`), **contagem restante = `2` (DEFEITO adicional: só marcou 10 das 12 como lidas, esperado `0`)**. |
| CT-025 | RN18 | **Falhou** | 10:41:56 | `"estou com dor no peito"` → SAMU 192 ✔; **`"ESTOU COM DOR NO PEITO"` → resposta genérica sem SAMU ✘**; **`"Tive uma CONVULSÃO"` → `"Não entendi..."` ✘**; **`"Tive uma CONVULSAO"` → `"Não entendi..."` ✘ (DEFEITO C.1 CRÍTICO)**. |
| CT-026 | RN18 | **Falhou** | 10:41:56 | Agendadas `11/12/2026` (mais próxima) e `14/12/2026` (mais distante); **assistente respondeu `14/12/2026, 10:00` (DEFEITO C.1: retornou a mais distante)**. Recusa de diagnóstico/medicamento → ✔. |
| CT-027 | RN19 | **Falhou** | 10:48:21 | Consulta às `11/12/2026 22:30` (Brasília): notificação exibiu `11/12/2026, 22:30` ✔; comprovante PDF ([CT-027-comprovante-22h30.pdf](CT-027-comprovante-22h30.pdf)) exibiu `11/12/2026, 22:30` e `R$ 200,00` ✔; **relatório de consultas PDF ([CT-027-relatorio-consultas-utc.pdf](CT-027-relatorio-consultas-utc.pdf)) exibiu `12/12 01:30` (UTC, dia seguinte e sem ano — DEFEITO adicional)**. |
