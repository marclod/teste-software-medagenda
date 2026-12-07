# Evidências — Rodada 2 / Reteste (API REST · CT-002 a CT-027)

- **Executor:** Marcleidson José Fernandes de Oliveira (M)
- **Data e hora da Rodada 2 (Reteste):** `07/12/2026 18:45:51` a `18:47:00` (`TZ=America/Sao_Paulo`)
- **Comparação com a Rodada 1:** `07/12/2026 10:41:51` a `10:48:21` ([rodada1-api-CT002-027.md](rodada1-api-CT002-027.md))
- **Ambiente:** Windows 11 · Docker `29.10.1` · Docker Compose `v5.8.1` · Node.js `v22.16.0` · `medagenda/` intocada (commit `9ca0430`)
- **Seed antes do reteste:** `07/12/2026 18:44:30 -03:00` → `Seed: 3 médicos, 10 pacientes, 197 consultas`
- **Seed após o reteste:** `07/12/2026 18:47:05 -03:00` → `Seed: 3 médicos, 10 pacientes, 197 consultas`

## Resultado consolidado dos retestes

Todos os **20 defeitos** da faixa `CT-002` a `CT-027` foram reproduzidos novamente com o **mesmo comportamento**, confirmando **frequência `2 de 2` (100% reproduzíveis, sem intermitência)**.

| Defeito | Issue | CT | Requisito | Rodada 1 (10:41) | Rodada 2 (18:45) | Frequência |
|---|---|---|---|---|---|---|
| DEF-002 | [#7](https://github.com/marclod/teste-software-medagenda/issues/7) | CT-021 | RN13 / 2.1 | Falhou (`200`) | Falhou (`200`) | **2 de 2** |
| DEF-003 | [#10](https://github.com/marclod/teste-software-medagenda/issues/10) | CT-025 | RN18 | Falhou (sem SAMU) | Falhou (sem SAMU) | **2 de 2** |
| DEF-004 | [#12](https://github.com/marclod/teste-software-medagenda/issues/12) | CT-015, CT-016 | RN10 | Falhou (`201`, `R$ 0`) | Falhou (`201`, `R$ 0`) | **2 de 2** |
| DEF-005 | [#13](https://github.com/marclod/teste-software-medagenda/issues/13) | CT-005 | RN03 | Falhou (`204` fraca) | Falhou (`204` fraca) | **2 de 2** |
| DEF-006 | [#14](https://github.com/marclod/teste-software-medagenda/issues/14) | CT-007 | RN05 | Falhou (`201` DV inv.) | Falhou (`201` DV inv.) | **2 de 2** |
| DEF-007 | [#15](https://github.com/marclod/teste-software-medagenda/issues/15) | CT-007 | RN05 | Falhou (`201` dup.) | Falhou (`201` dup.) | **2 de 2** |
| DEF-008 | [#16](https://github.com/marclod/teste-software-medagenda/issues/16) | CT-008 | RN05 | Falhou (`201` amanhã) | Falhou (`201` amanhã) | **2 de 2** |
| DEF-009 | [#17](https://github.com/marclod/teste-software-medagenda/issues/17) | CT-010 | RN07 | Falhou (`201` passado) | Falhou (`201` passado) | **2 de 2** |
| DEF-010 | [#18](https://github.com/marclod/teste-software-medagenda/issues/18) | CT-011 | RN07 | Falhou (`201` `09:31`) | Falhou (`201` `09:31`) | **2 de 2** |
| DEF-011 | [#19](https://github.com/marclod/teste-software-medagenda/issues/19) | CT-012 | RN07 | Falhou (`201` `09:15`) | Falhou (`201` `09:15`) | **2 de 2** |
| DEF-012 | [#20](https://github.com/marclod/teste-software-medagenda/issues/20) | CT-013 | RN08 | Falhou (`201` `1h59`) | Falhou (`201` `1h59`) | **2 de 2** |
| DEF-013 | [#21](https://github.com/marclod/teste-software-medagenda/issues/21) | CT-014 | RN09 | Falhou (`201` 4ª conf.) | Falhou (`201` 4ª conf.) | **2 de 2** |
| DEF-023 | [#31](https://github.com/marclod/teste-software-medagenda/issues/31) | CT-020 | RN12 | Falhou (`200` `23h59`) | Falhou (`200` `23h59`) | **2 de 2** |
| DEF-024 | [#35](https://github.com/marclod/teste-software-medagenda/issues/35) | CT-018 | RN11 | Falhou (`200` finais) | Falhou (`200` finais) | **2 de 2** |
| DEF-025 | [#36](https://github.com/marclod/teste-software-medagenda/issues/36) | CT-019 | RN11 | Falhou (`200` +4d) | Falhou (`200` +4d) | **2 de 2** |
| DEF-026 | [#37](https://github.com/marclod/teste-software-medagenda/issues/37) | CT-022 | RN13 | Falhou (`200` `-1d`) | Falhou (`200` `-1d`) | **2 de 2** |
| DEF-027 | [#38](https://github.com/marclod/teste-software-medagenda/issues/38) | CT-027 | RN19 | Falhou (`12/12 01:30` UTC) | Falhou (`12/12 01:30` UTC) | **2 de 2** |
| DEF-028 | [#39](https://github.com/marclod/teste-software-medagenda/issues/39) | CT-023 | RN15 | Falhou (lembrete p/ canc.) | Falhou (lembrete p/ canc.) | **2 de 2** |
| DEF-029 | [#40](https://github.com/marclod/teste-software-medagenda/issues/40) | CT-024 | RN15 | Falhou (`naoLidas=2`) | Falhou (`naoLidas=2`) | **2 de 2** |
| DEF-030 | [#41](https://github.com/marclod/teste-software-medagenda/issues/41) | CT-026 | RN18 | Falhou (mais distante) | Falhou (mais distante) | **2 de 2** |

## Observações da Rodada 2
- Os casos que já haviam passado na Rodada 1 (`CT-002`, `CT-003`, `CT-004`, `CT-006`, `CT-009`) **continuaram passando (`2 de 2`)**.
- O `CT-017` (RN11 — transições válidas com consulta de hoje da Dra. Helena) já havia passado em horário comercial na Rodada 1 (`10:41`). Na Rodada 2 (`18:45`, após o fim do expediente das `18:00` da Dra. Helena), não havia mais consulta pendente no dia de hoje no seed — comportamento esperado e já previsto na seção 3.6 do Plano de Testes.
