# Rodada dos CT-043 a CT-057

Execução entre 07/12/2026 e 08/12/2026 (America/Sao_Paulo). Windows 11, MedAgenda pelo Docker Compose recriado com `--build` a partir da `main` e seed aplicado. Testes manuais no Firefox e no Chrome. Automação com Playwright 1.65.1 (Chrome e Firefox, 1280 e 390 px), axe-core 4.14.1 e k6 2.4.0.

## Relatórios

- [k6](relatorios/k6-relatorio.html) e [resumo do k6](relatorios/k6-resumo.json): 50 usuários, p95 de 7,13 ms e 0,00% de erros.
- [Playwright e2e](relatorios/junit-e2e.xml): rodada oficial de 07/12 às 23:02, 44 testes, 40 aprovados e 4 pulados (CT-053 sem horário livre no fim do dia).
- [Playwright e2e, CT-053](relatorios/junit-e2e-ct053.xml): 08/12 às 00:36, 4 aprovados.
- [axe](relatorios/junit-a11y.xml): 07/12 às 23:08, login sem violações e 12 falhas esperadas do DEF-031.
- [API](relatorios/api-ct043-ct044.txt): códigos HTTP, senha e token, 08/12 às 00:32.

## Resultados

| Caso | Situação | Defeitos |
|---|---|---|
| CT-043 | Passou | |
| CT-044 | Passou | |
| CT-045 | Passou | |
| CT-046 | Falhou | [DEF-031 (#49)](https://github.com/marclod/teste-software-medagenda/issues/49) |
| CT-047 | Passou | |
| CT-048 | Passou | |
| CT-049 | Passou | [DEF-033 (#57)](https://github.com/marclod/teste-software-medagenda/issues/57), achado durante a conferência |
| CT-050 | Falhou | [DEF-034 (#58)](https://github.com/marclod/teste-software-medagenda/issues/58) |
| CT-051 | Passou | |
| CT-052 | Passou | |
| CT-053 | Passou | |
| CT-054 | Passou | |
| CT-055 | Passou | |
| CT-056 | Passou | |
| CT-057 | Falhou | [DEF-030 (#41)](https://github.com/marclod/teste-software-medagenda/issues/41) e [DEF-035 (#59)](https://github.com/marclod/teste-software-medagenda/issues/59) |

Os detalhes de cada execução estão na ficha do caso, em [casos de teste](../../casos-de-teste/README.md).
