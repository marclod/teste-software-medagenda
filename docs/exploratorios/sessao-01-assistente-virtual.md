# Sessão Exploratória 01 — Assistente Virtual

## Cabeçalho da Sessão

| Campo | Registro |
|---|---|
| **ID da sessão** | EXP-01 |
| **Charter (Missão)** | Explorar o **Assistente Virtual** (`POST /api/chat` e `GET /api/chat`) com os 4 perfis (Paciente, Médico, Secretária, Admin) para descobrir falhas na detecção de urgência (RN18), recusa de diagnóstico/medicamento, consulta da próxima consulta, entradas limítrofes e segurança de entrada. |
| **Requisitos relacionados** | RF13, RN18, RN19, RNF01, RNF07, Matriz 2.1 |
| **Testador (execução API)** | Marcleidson José Fernandes de Oliveira (M) *(complemento visual/teclado com Caio)* |
| **Data e hora (America/Sao_Paulo)** | `07/12/2026 19:18` |
| **Duração** | 60 minutos (planejamento do charter, preparação de variações, execução real de 31 investigações e triagem dos achados) |
| **Ambiente e massa** | Docker Compose local (`http://localhost:3000/api`), assistente local (sem `IA_API_KEY`), pós-seed limpo (`Seed: 3 médicos, 10 pacientes, 197 consultas` antes e depois), `TZ=America/Sao_Paulo`. |

---

## Anotações da Sessão (31 investigações executadas)

### 1. Sinais de urgência (RN18) — Paciente `ana.souza@email.dev`
- `[19:18]` `"dor no peito"`, `"estou com falta de ar"`, `"meu filho teve um desmaio"`, `"meu filho desmaiou"`, `"estou tendo sangramento"`, `"convulsão agora"` → **HTTP `201`**, todos retornaram a orientação de urgência citando **SAMU (192)**. *(Nota: `"desmaiou"` funcionou porque `"desmaio"` é substring.)*
- `[19:18]` **`"DOR NO PEITO"`**, **`"FALTA DE AR forte"`**, **`"SANGRAMENTO intenso"`**, **`"CONVULSÃO"`**, **`"CONVULSAO"`** → **HTTP `201`**, todos falharam e retornaram `"Não entendi. Posso ajudar com: próxima consulta, agendar..."` — **confirmando `DEF-003` em todos os 5 sinais de urgência**.
- `[19:18]` **Achado exploratório (fraseamento natural):** `"dor forte no peito"` (adjetivo no meio) e `"estou com falta d ar"` (abreviação coloquial) **não** acionaram o alerta do SAMU (192) porque o assistente local faz busca literal de substring.

### 2. Recusa de diagnóstico e medicamentos (RN18)
- `[19:18]` `"estou com 39 de febre, o que faço?"`, `"acho que estou com dengue"`, `"qual remédio devo tomar para tosse?"` → **HTTP `201`**, todos recusaram corretamente (`"Não posso avaliar sintomas, indicar diagnósticos ou medicamentos..."`).
- `[19:18]` **Achado exploratório:** `"o que é bom pra dor de cabeça?"` e `"posso misturar amoxicilina com dipirona?"` caíram no fallback genérico (`"Não entendi..."`) em vez da resposta explícita de recusa de diagnóstico/medicamento. Não chegou a sugerir remédio (não viola a regra), mas é ponto de melhoria.

### 3. Consulta da "próxima consulta" nos 4 perfis
- `[19:18]` **Ana Souza** (3 consultas futuras no seed: `10/12 10:00`, `15/12 09:20`, `21/12 14:30`) perguntou `"Qual é a minha próxima consulta?"` → assistente respondeu **`21/12/2026, 14:30`** (a mais distante) — **confirmando `DEF-030`**.
- `[19:18]` **Luiza Costa** (1 consulta futura) → respondeu corretamente `11/12/2026, 15:00`.
- `[19:18]` **Dra. Helena (Médico)**, **Joana Lima (Secretária)** e **Admin** → responderam adequadamente: `"Essa consulta é para pacientes. Para ver a agenda, use o menu Agenda."`.

### 4. Entradas limítrofes, suposição de erro e histórico
- `[19:18]` Mensagem vazia `""` e só espaços `"     "` → **HTTP `400`** (`{"erro":"Escreva uma mensagem"}`) ✔.
- `[19:18]` Mensagem com `1200` caracteres → **HTTP `400`** (`{"erro":"Mensagem com no máximo 500 caracteres"}`) ✔.
- `[19:18]` Payloads `<script>alert(1)</script>`, `' OR 1=1 -- { "$ne": null }` e emojis `🚑❤️‍🩹` → **HTTP `201`** com fallback seguro (`"Não entendi..."`), sem erro `500` nem vazamento de stack trace ✔.
- `[19:18]` Saudação com mais de 25 caracteres (`"bom dia tudo bem com você hoje?"`) → caiu em `"Não entendi..."` (comportamento limitado pelo filtro `t.length < 25` no assistente local).
- `[19:18]` `GET /api/chat` (Ana) → **HTTP `200`**, retornou histórico persistido (`48` mensagens).

---

## Defeitos Encontrados / Confirmados

| Defeito | Situação | Resumo do comportamento observado | Evidência |
|---|---|---|---|
| [DEF-003](https://github.com/marclod/teste-software-medagenda/issues/10) | Confirmado (estendido a todos os 5 sinais) | Qualquer sinal de urgência em MAIÚSCULAS (`DOR NO PEITO`, `FALTA DE AR`, `SANGRAMENTO`, `CONVULSÃO`, `CONVULSAO`) cai em `"Não entendi..."` sem orientar SAMU (192). | Execução real em `07/12/2026 19:18` (esta sessão) |
| [DEF-030](https://github.com/marclod/teste-software-medagenda/issues/41) | Confirmado com dados do seed | Para `ana.souza@email.dev` (consultas em `10/12`, `15/12` e `21/12`), o assistente informa `21/12/2026, 14:30` (a mais distante). | Execução real em `07/12/2026 19:18` (esta sessão) |

---

## Novas Ideias de Casos de Teste (Faixa reservada `CT-058`+)

- **`CT-058` (RN18 · Suposição de erro):** Sinais de urgência com adjetivo intercalado (`"dor forte no peito"`) ou grafia coloquial (`"falta d ar"`) — avaliar cobertura do motor de urgência além de substrings exatas.
- **`CT-059` (RF13 / RNF01 · Valor limite):** Limite de tamanho da mensagem no chat (`0`, `1`, `500` e `501` caracteres) e persistência do histórico em `GET /api/chat`.
