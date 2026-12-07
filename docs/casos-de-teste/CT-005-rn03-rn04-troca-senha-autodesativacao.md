# CT-005 — Troca da própria senha e bloqueio de autodesativação do administrador

| Campo | Registro |
|---|---|
| ID | CT-005 |
| Requisito | RN03, RN04, RF14 |
| Título | Validar troca da própria senha (Meu perfil) e impedir admin de desativar a própria conta |
| Técnica | Partição de equivalência + Suposição de erro |
| Pré-condições | MedAgenda com seed aplicado; conta descartável `QA-Perfil` criada pelo admin e logada; sessão de `admin@medagenda.dev` disponível. |
| Passos / entrada | 1. Logado como `QA-Perfil`, em `Meu perfil` (e via `PUT /api/perfil/senha`), tentar trocar a senha informando `senhaAtual` incorreta e `novaSenha` forte.<br>2. Tentar trocar informando `senhaAtual` correta e `novaSenha: "fraca"`.<br>3. Trocar informando `senhaAtual` correta e `novaSenha: "NovaSenhaQA123"`; em seguida tentar login com a senha antiga e depois com a nova.<br>4. Logado como `admin@medagenda.dev`, enviar `PATCH /api/usuarios/:idDoAdmin/ativo` com `{ "ativo": false }`. |
| Resultado esperado | 1. Recusado com HTTP `400` e mensagem clara na interface; senha antiga continua válida.<br>2. Recusado com HTTP `400`.<br>3. Troca aceita (HTTP `204`); login com senha antiga retorna `401`; login com a nova senha retorna `200`.<br>4. Autodesativação do admin recusada com HTTP `422` ("O administrador não pode desativar a própria conta"). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) Senha atual incorreta → `400` ✔; 2) **Nova senha `"fraca"` aceita com HTTP `204` (DEFEITO RN03)** ✘; 3) Troca subsequente afetada porque a senha foi alterada para `"fraca"`; 4) Autodesativação do admin → `422` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-005](https://github.com/marclod/teste-software-medagenda/issues/13) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
