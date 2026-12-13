# CT-041 · Buscar uma ficha por nome e CPF

| Campo | Registro |
|---|---|
| ID | CT-041 |
| Requisito | RF03 |
| Título | Buscar uma ficha por nome e CPF |
| Técnica | Partição de equivalência |
| Pré-condições | Sessão de recepção e ficha fictícia com nome e CPF únicos. |
| Passos / entrada | Abra Pacientes. Pesquise pelo nome e confirme que aparece a ficha esperada. Pesquise pelo CPF completo com e sem pontuação e confira a mesma ficha. Procure um termo ausente. |
| Resultado esperado | Os dois critérios válidos retornam a mesma ficha. A busca sem correspondência apresenta Nenhum paciente encontrado. |
| Resultado obtido | 07/12/2026. A recepção encontrou as duas fichas fictícias pelo nome. O CPF completo retornou lista vazia com pontuação e sem pontuação depois de a busca acabar. O teste inicial aceitava o resultado ainda visível da consulta anterior e foi substituído pela confirmação que espera cada resposta. |
| Situação | **Falhou** |
| Evidência | [Rodada local](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-041) · [DEF-020 (#28)](https://github.com/marclod/teste-software-medagenda/issues/28) |
