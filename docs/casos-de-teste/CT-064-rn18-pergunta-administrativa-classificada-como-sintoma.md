# CT-064 · Pergunta administrativa com "tenho", "estou com" ou "oi" não é tratada como sintoma nem saudação

| Campo | Registro |
|---|---|
| ID | CT-064 |
| Requisito | RN18, RF13 *(derivado da sessão exploratória SE-01)* |
| Título | Pergunta administrativa com "tenho", "estou com" ou "oi" não é tratada como sintoma nem saudação |
| Técnica | Suposição de erro (palavra-gatilho dentro de pergunta administrativa) |
| Pré-condições | MedAgenda com o seed aplicado (assistente local, sem `IA_API_KEY`); logado como `luiza.costa@email.dev` (paciente), com o Assistente virtual aberto. |
| Passos / entrada | Enviar, uma por vez:<br>1. `tenho consulta amanhã?`<br>2. `estou com dúvida sobre o horário`<br>3. `estou com plano de saúde, aceita?`<br>4. `quero marcar uma coisa`<br>5. `oi, qual o valor da consulta de cardiologia?` (para comparar) |
| Resultado esperado | As quatro são perguntas administrativas (consulta, horário, convênio e agendamento). O assistente responde sobre o assunto perguntado, sem recusar diagnóstico e sem cumprimentar. A pergunta 5 recebe a resposta sobre valor e convênio. |
| Resultado obtido | Executado em 09/12/2026 às 01h10 (Chrome 159, `luiza.costa`).<br>1) "Não posso avaliar sintomas, indicar diagnósticos ou medicamentos…" ✘<br>2) A mesma recusa ✘<br>3) A mesma recusa ✘<br>4) "Olá, Luíza! Sou o assistente virtual…" ✘<br>Já `oi, qual o valor da consulta de cardiologia?` recebeu a resposta sobre valor e convênio ✔. |
| Situação | **Falhou** |
| Evidência | [tenho consulta e dúvida](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-tenho-consulta-duvida-horario.png) · [plano de saúde](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-plano-de-saude.png) · [quero marcar](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-quero-marcar-uma-coisa.png) · [Sessão exploratória SE-01](../exploratorios/sessao-01-assistente-virtual.md) · [DEF-036 (#69)](https://github.com/marclod/teste-software-medagenda/issues/69) |
