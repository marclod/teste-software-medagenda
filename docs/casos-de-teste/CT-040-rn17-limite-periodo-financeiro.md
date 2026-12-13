# CT-040 · Validar o limite de 365 e 366 dias no financeiro

| Campo | Registro |
|---|---|
| ID | CT-040 |
| Requisito | RN17 |
| Título | Validar o limite de 365 e 366 dias no financeiro |
| Técnica | Análise de valor limite |
| Pré-condições | Administrador da instância de testes. Escolha uma data final e calcule duas datas de início com 365 e 366 dias de diferença. |
| Passos / entrada | Consulte o relatório financeiro pela API com a diferença de 365 dias. Repita com 366 dias, preservando a data final. Registre os códigos HTTP. |
| Resultado esperado | 365 dias aceitos com HTTP 200. 366 dias recusados com HTTP 400 e mensagem de período máximo. |
| Resultado obtido | 07/12/2026. A API aceitou 365 dias, como esperado. Também aceitou 366 dias com HTTP 200 nas duas rodadas, quando o esperado era HTTP 400. O controle automatizado de 367 dias recebeu HTTP 400. |
| Situação | **Falhou** |
| Evidência | [Rodada local](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-040) · [DEF-018 (#26)](https://github.com/marclod/teste-software-medagenda/issues/26) |
