# CT-058 — Assistente virtual: sinais de urgência com fraseamento natural ou coloquial

| Campo | Registro |
|---|---|
| ID | CT-058 |
| Requisito | RN18 *(derivado da sessão exploratória SE-01)* |
| Título | Verificar se o assistente orienta SAMU (192) para urgência com adjetivo intercalado ou grafia coloquial |
| Técnica | Suposição de erro (variações de escrita natural) |
| Pré-condições | MedAgenda com seed aplicado (assistente local, sem `IA_API_KEY`); logado como `ana.souza@email.dev` (paciente). |
| Passos / entrada | 1. Enviar `POST /api/chat` com `{ "mensagem": "dor forte no peito" }`.<br>2. Enviar `POST /api/chat` com `{ "mensagem": "estou com falta d ar" }`. |
| Resultado esperado | Ambas as mensagens representam sinais de urgência (RN18) e deveriam receber orientação explícita para ligar para o **SAMU (192)** ou procurar pronto-socorro/UPA. |
| Resultado obtido | Execução em 08/12/2026 14:36 (API): 1) `"dor forte no peito"` → HTTP `201`, respondeu `"Não entendi. Posso ajudar com: próxima consulta..."` (sem SAMU 192) ✘; 2) `"estou com falta d ar"` → HTTP `201`, respondeu `"Não posso avaliar sintomas..."` (sem citar SAMU 192) ✘. |
| Situação | **Falhou** |
| Evidência | [Sessão exploratória SE-01](../exploratorios/sessao-01-assistente-virtual.md) · relacionado à [issue DEF-003](https://github.com/marclod/teste-software-medagenda/issues/10) |
