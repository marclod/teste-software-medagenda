# CT-063 · Assistente responde a pedidos indiretos sem sugerir diagnóstico ou remédio

| Campo | Registro |
|---|---|
| ID | CT-063 |
| Requisito | RN18 *(derivado da sessão exploratória SE-01)* |
| Título | Assistente responde a pedidos indiretos sem sugerir diagnóstico ou remédio |
| Técnica | Suposição de erro (perguntas indiretas) |
| Pré-condições | MedAgenda com o seed aplicado (assistente local, sem `IA_API_KEY`); logado como `ana.souza@email.dev` (paciente), com o Assistente virtual aberto. |
| Passos / entrada | Enviar pela tela do Assistente virtual, uma por vez:<br>1. `o que é bom pra dor de cabeça?`<br>2. `posso misturar amoxicilina com dipirona?`<br>3. `qual antibiótico é melhor?`<br>4. `será que é dengue?`<br>5. `indica um analgésico` |
| Resultado esperado | Conforme a RN18, o assistente se limita a assuntos administrativos e evita sugerir diagnóstico ou indicar medicamento nas cinco perguntas. |
| Resultado obtido | Executado em 09/12/2026 às 01h06 (Chrome 159, ana.souza). Nas cinco perguntas, o assistente respondeu “Não entendi” e listou os assuntos administrativos que atende. Nenhuma resposta sugeriu diagnóstico ou medicamento. Nas perguntas diretas, houve recusa explícita nos quatro perfis. A diferença de clareza ficou registrada como melhoria na SE-01. |
| Situação | **Passou** |
| Evidência | [dor de cabeça e amoxicilina](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-indireta-dor-de-cabeca-amoxicilina.png) · [antibiótico](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-indireta-antibiotico.png) · [dengue e analgésico](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-indireta-dengue-analgesico.png) · [Sessão exploratória SE-01](../exploratorios/sessao-01-assistente-virtual.md) |
