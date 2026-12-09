# CT-065 · Limite de 500 caracteres e falha de rede pela tela do Assistente

| Campo | Registro |
|---|---|
| ID | CT-065 |
| Requisito | RF13, RNF07 *(derivado da sessão exploratória SE-01)* |
| Título | Limite de 500 caracteres e falha de rede pela tela do Assistente |
| Técnica | Análise de valor limite (1, 500 e 501 caracteres) e suposição de erro (API indisponível) |
| Pré-condições | MedAgenda com o seed aplicado; logado como `ana.souza@email.dev` (paciente), com o Assistente virtual aberto. |
| Passos / entrada | 1. Enviar uma mensagem de 1 caractere (`a`).<br>2. Enviar uma mensagem de 500 caracteres (`a` repetido).<br>3. Colar e enviar uma mensagem de 501 caracteres.<br>4. Com a mensagem de 501 na tela, recarregar a página com F5.<br>5. Desligar a rede do navegador, enviar `horario de funcionamento` e observar o aviso. |
| Resultado esperado | 1 e 2. Mensagem aceita e respondida.<br>3. O campo impede ou avisa antes do envio, perto do campo e em português, e a conversa não guarda uma mensagem que não foi enviada.<br>4. A mensagem de 501 caracteres não aparece.<br>5. Aviso em português e sem código técnico (RNF07). |
| Resultado obtido | Executado em 09/12/2026 entre 01h07 e 01h12 (Chrome 159; o passo 3 também no Firefox 159).<br>1 e 2) Aceitas e respondidas ✔<br>3) O campo aceitou os 501 (o limite dele é 600). Depois do envio, "Mensagem com no máximo 500 caracteres" apareceu numa faixa no topo da página, o balão ficou na conversa sem resposta e o texto sumiu do campo ✘<br>4) Depois do F5 o balão sumiu ✔<br>5) Apareceu "Failed to fetch", em inglês, e a mensagem ficou sem resposta até o F5 ✘ |
| Situação | **Falhou** |
| Evidência | [500 caracteres](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0107-500-caracteres.png) · [501 caracteres](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-501-caracteres.png) · [501 após F5](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0108-501-apos-f5.png) · [501 no Firefox](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0142-firefox-501.png) · [rede desligada](../evidencias/se-01-assistente-virtual-2026-12-09/se01-0141-rede-desligada.png) · [Sessão exploratória SE-01](../exploratorios/sessao-01-assistente-virtual.md) · ligado ao [DEF-034 (#58)](https://github.com/marclod/teste-software-medagenda/issues/58), que registra erros longe do campo em outras telas · [DEF-037 (#70)](https://github.com/marclod/teste-software-medagenda/issues/70) para o erro de rede em inglês no passo 5 · O CT-059 cobre os mesmos limites pela API |
