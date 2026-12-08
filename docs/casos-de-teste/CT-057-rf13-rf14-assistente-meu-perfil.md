# CT-057 · Assistente e Meu perfil pela interface

| Campo | Registro |
|---|---|
| ID | CT-057 |
| Requisito | RF13, RF14 |
| Título | Conversar com o assistente e alterar os próprios dados em Meu perfil |
| Técnica | Partição de equivalência (tipo de pergunta) |
| Pré-condições | MedAgenda com seed aplicado; conta `luiza.costa@email.dev`. |
| Passos / entrada | 1. No Assistente, perguntar "qual minha próxima consulta?", "quais médicos atendem?" e "aceita convênio?".<br>2. Em Meu perfil, trocar o telefone para `(83) 99000-1122`, salvar e recarregar a página. |
| Resultado esperado | 1. Respostas sobre o assunto perguntado, com dados reais do sistema.<br>2. Mensagem de sucesso e o telefone novo continua lá depois de recarregar. |
| Resultado obtido | Execução manual em 08/12/2026 entre 00:15 e 00:21 (Firefox, perfil Paciente `luiza.costa@email.dev`). 1. "quais médicos atendem?" listou os 3 médicos do sistema com especialidade ✔; "aceita convênio?" respondeu sobre convênios e valor da consulta ✔; "qual minha próxima consulta?" informou `11/12/2026, 15:00`, mas Minhas consultas tem consulta Agendada em `08/12/2026` (a mais próxima) ✘, mesmo comportamento do DEF-030. 2. Telefone alterado para `(83) 99000-1122`, mensagem "Dados atualizados." e telefone mantido após o F5 ✔; porém, logo após salvar, o quadro Minha ficha mostrou CPF e convênio vazios e nascimento "Invalid Date" até recarregar a página (2 de 2) ✘, registrado no DEF-035. |
| Situação | **Falhou** |
| Evidência | [ct-057-1-assistente.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-057-1-assistente.png), [ct-057-2-minhas-consultas.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-057-2-minhas-consultas.png), [ct-057-3-perfil-salvo.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-057-3-perfil-salvo.png), [ct-057-4-perfil-f5.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-057-4-perfil-f5.png), [ct-057-5-ficha-repetido.png](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-057-5-ficha-repetido.png) · [issue DEF-030](https://github.com/marclod/teste-software-medagenda/issues/41) · [issue DEF-035](https://github.com/marclod/teste-software-medagenda/issues/59) |
