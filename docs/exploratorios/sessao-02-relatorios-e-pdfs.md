# Sessão Exploratória 02 — Relatórios e Documentos em PDF

## Cabeçalho da Sessão

| Campo | Registro |
|---|---|
| **ID da sessão** | EXP-02 |
| **Charter (Missão)** | Explorar os endpoints de **Relatórios** (`/api/relatorios/consultas`, `/api/relatorios/financeiro` e respectivos `.pdf`) e **PDFs clínicos** (`/comprovante.pdf`, `/receita.pdf`) com os 4 perfis para descobrir inconsistências de cálculo, fronteiras de período, divisão por zero, permissões e fuso horário. |
| **Requisitos relacionados** | RF09, RF15, RN14, RN16, RN17, RN19, RNF01, RNF02, Matriz 2.1 |
| **Testador (execução API)** | Marcleidson José Fernandes de Oliveira (M) *(complemento visual com Caio)* |
| **Data e hora (America/Sao_Paulo)** | `07/12/2026 19:18` |
| **Duração** | 60 minutos (planejamento do charter, execução real de 19 investigações e análise cruzada de totais) |
| **Ambiente e massa** | Docker Compose local (`http://localhost:3000/api`), pós-seed limpo (`Seed: 3 médicos, 10 pacientes, 197 consultas` antes e depois), `TZ=America/Sao_Paulo`. |

---

## Anotações da Sessão (19 investigações executadas)

### 1. Fronteiras de período e divisão por zero (RN16 e RN17)
- `[19:18]` **Período de 1 único dia (`2026-12-07` a `2026-12-07`):** `GET /relatorios/consultas` retornou **HTTP `200`** com **`total=0`**, mesmo existindo consultas no dia de hoje no seed — **confirmando e agravando `DEF-015`** (como o dia final é exclusivo `$lt`, consultar um único dia sempre devolve vazio!).
- `[19:18]` **Período futuro sem consultas (`2027-06-05` a `2027-06-10`):**
  - `/relatorios/consultas` → `200`, `total=0`, `taxaFaltas=0`, `taxaCancelamento=0` (sem divisão por zero/`NaN`) ✔.
  - `/relatorios/financeiro` → `200`, `receita=0`, `atendimentos=0`, `ticketMedio=0` ✔.
  - `/relatorios/consultas.pdf` (`2304` bytes) e `/relatorios/financeiro.pdf` (`2128` bytes) → geram PDFs válidos sem erro `500` ✔.
- `[19:18]` **Datas invertidas (`fim < inicio`)** → **HTTP `400`** (`"A data final deve ser igual ou posterior à inicial"`) ✔.
- `[19:18]` **Sem parâmetros `inicio`/`fim`** → **HTTP `400`** (`"Informe inicio e fim no formato AAAA-MM-DD"`) ✔.
- `[19:18]` **`medicoId` malformado** → **HTTP `400`** (`"medicoId inválido"`) ✔.
- `[19:18]` **Janela máxima de 1 ano (RN17):** `365 dias` → `200`; **`366 dias` → `200` (confirmando `DEF-018`)**; `367 dias` → `400` (`"Período máximo de 1 ano"`).

### 2. Consistência entre Relatório de Consultas e Financeiro (14 dias: `23/11` a `07/12`)
- `[19:18]` **Achado crítico na exploração cruzada:** no período de 14 dias, `/relatorios/consultas` contabilizou `total=43` (`27 REALIZADA`, `9 CANCELADA`, `7 FALTOU`), enquanto `/relatorios/financeiro` contabilizou **`atendimentos=36`** (`27 + 9`) e **`receita=R$ 8.950,00`**! Ou seja, **além de consultas agendadas (`DEF-017`), consultas CANCELADAS também estão sendo somadas na receita financeira** (o sistema exclui apenas `FALTOU`, violando gravemente a RN17).

### 3. Permissões nos Relatórios e PDFs (Matriz 2.1 e RN14)
- `[19:18]` Paciente em `GET /relatorios/consultas` → **HTTP `403`** ✔.
- `[19:18]` Secretária e Médica em `GET /relatorios/financeiro` → **HTTP `403`** ✔.
- `[19:18]` **Médica (`helena.costa`) passando `?medicoId=<Dr. Ricardo>`** em `GET /relatorios/consultas` → **HTTP `200`**, mas a API ignorou o filtro indevido e retornou **apenas consultas da própria Dra. Helena** (`total=20`, `["Dra. Helena Costa"]`) ✔.
- `[19:18]` Secretária tentando `GET /consultas/:id/comprovante.pdf` → **HTTP `403`** (`"Documentos clínicos são restritos ao médico e ao paciente"`) ✔.
- `[19:18]` `GET /consultas/:id/receita.pdf` em consulta `AGENDADA` → **HTTP `422`** (`"Documento disponível após a consulta"`) ✔.
- `[19:18]` `GET /consultas/:id/comprovante.pdf` em consulta `CANCELADA` → **HTTP `200`** (`2231` bytes, conforme RN14: comprovante disponível para qualquer consulta) ✔.

---

## Defeitos Encontrados / Confirmados

| Defeito | Situação | Resumo do comportamento observado | Evidência |
|---|---|---|---|
| [DEF-015](https://github.com/marclod/teste-software-medagenda/issues/23) | Confirmado (caso extremo `inicio == fim`) | Consultar relatório de 1 único dia (`2026-12-07` a `2026-12-07`) retorna `total=0`, mesmo havendo consultas hoje no banco. | Execução real em `07/12/2026 19:18` (esta sessão) |
| [DEF-017](https://github.com/marclod/teste-software-medagenda/issues/25) | Confirmado (impacto ampliado) | No período de 14 dias, o financeiro somou `36` atendimentos (`27 REALIZADAS + 9 CANCELADAS`) = `R$ 8.950,00`, inflando a receita também com consultas **canceladas**. | Execução real em `07/12/2026 19:18` (esta sessão) |
| [DEF-018](https://github.com/marclod/teste-software-medagenda/issues/26) | Confirmado | Relatório financeiro aceita janela de `366` dias (`200`) e só rejeita a partir de `367` dias (`400`). | Execução real em `07/12/2026 19:18` (esta sessão) |

---

## Novas Ideias de Casos de Teste (Faixa reservada `CT-058`+)

- **`CT-060` (RN16 · Valor limite):** Relatório de consultas com `inicio == fim` (1 único dia com consultas cadastradas) deve retornar as consultas daquele dia, não `total=0`.
- **`CT-061` (RN17 · Partição de equivalência):** Consulta com status `CANCELADA` no período **não** deve compor `receita` nem `atendimentos` no relatório financeiro (nem no PDF exportado).
