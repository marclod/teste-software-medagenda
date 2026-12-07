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
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [prints em `docs/evidencias/` após execução] |
