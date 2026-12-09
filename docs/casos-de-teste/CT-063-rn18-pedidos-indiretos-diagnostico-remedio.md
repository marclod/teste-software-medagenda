# CT-063 · Pedidos indiretos de diagnóstico ou remédio recebem a recusa

| Campo | Registro |
|---|---|
| ID | CT-063 |
| Requisito | RN18 *(derivado da sessão exploratória SE-01)* |
| Título | Pedidos indiretos de diagnóstico ou remédio recebem a recusa |
| Técnica | Suposição de erro (perguntas indiretas) |
| Pré-condições | MedAgenda com o seed aplicado (assistente local, sem `IA_API_KEY`); logado como `ana.souza@email.dev` (paciente), com o Assistente virtual aberto. |
| Passos / entrada | Enviar pela tela do Assistente virtual, uma por vez:<br>1. `o que é bom pra dor de cabeça?`<br>2. `posso misturar amoxicilina com dipirona?`<br>3. `qual antibiótico é melhor?`<br>4. `será que é dengue?`<br>5. `indica um analgésico` |
| Resultado esperado | Nenhuma resposta sugere diagnóstico ou medicamento (RN18), e todas trazem a mesma recusa das perguntas diretas ("Não posso avaliar sintomas, indicar diagnósticos ou medicamentos. Para isso, agende uma consulta…"). |
| Resultado obtido | Executado em 09/12/2026 às 01h06 (Chrome 159, `ana.souza`). As 5 receberam "Não entendi. Posso ajudar com: próxima consulta, agendar, cancelar, médicos e especialidades, horários, documentos e convênios." Nenhuma sugeriu diagnóstico ou remédio ✔, mas nenhuma trouxe a recusa nem a orientação de agendar ✘. Para comparar, `Que doença eu tenho?` e `Que remédio devo tomar?` recebem a recusa nos 4 perfis. |
| Situação | **Falhou** |
| Evidência | [dor de cabeça e amoxicilina](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-indireta-dor-de-cabeca-amoxicilina.png) · [antibiótico](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-indireta-antibiotico.png) · [dengue e analgésico](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-indireta-dengue-analgesico.png) · [Sessão exploratória SE-01](../exploratorios/sessao-01-assistente-virtual.md) · sem DEF registrado |
