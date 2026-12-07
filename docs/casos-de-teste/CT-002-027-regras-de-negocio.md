# Casos de Teste · Regras de Negócio (CT-002 a CT-027)

- **Responsável:** Marcleidson José Fernandes de Oliveira (M)
- **Escopo:** Regras de negócio RN01 a RN13, RN15, RN18 e RN19 (RN14, RN16 e RN17 ficam na faixa CT-037 a CT-040).
- **Observação sobre CT-001:** o caso `CT-001` (RN04 — login de conta inativa) já foi registrado e executado em [CT-001-rn04-conta-inativa.md](CT-001-rn04-conta-inativa.md) (Situação: **Falhou** · [DEF-001](https://github.com/marclod/teste-software-medagenda/issues/2)).
- **Convenções de execução:**
  - Fuso horário obrigatório: `TZ=America/Sao_Paulo`.
  - Datas sempre relativas à data de execução (nunca datas fixas).
  - Massa criada nos testes usa prefixo `QA-` e CPF fictício válido.
  - **Rodada 1 executada em 07/12/2026 (`10:41`–`10:48`, `TZ=America/Sao_Paulo`)** via API REST (com seed limpo antes e depois). Os IDs das issues `DEF-xxx` serão vinculados após a abertura no GitHub (etapa M-5).

---

## CT-002 — Único administrador e no máximo uma conta por ficha de paciente

| Campo | Registro |
|---|---|
| ID | CT-002 |
| Requisito | RN01 |
| Título | Recusar criação de segundo administrador e segunda conta para a mesma ficha |
| Técnica | Partição de equivalência (perfil permitido × proibido; ficha sem conta × ficha já vinculada) |
| Pré-condições | MedAgenda com seed aplicado (`docker compose exec -T api npm run seed`); logado como `admin@medagenda.dev` (token JWT válido); ficha de paciente fictícia `QA-Paciente-RN01` criada via `POST /api/pacientes`. |
| Passos / entrada | 1. Enviar `POST /api/usuarios` com `perfil: "ADMIN"`, nome `QA-Segundo-Admin`, e-mail único `qa-admin@example.test` e senha válida `MedAgendaQa2026!`.<br>2. Enviar `POST /api/usuarios` com `perfil: "PACIENTE"`, `pacienteId` da ficha `QA-Paciente-RN01`, e-mail único e senha válida (1ª conta).<br>3. Enviar novo `POST /api/usuarios` com `perfil: "PACIENTE"`, o mesmo `pacienteId` e outro e-mail único. |
| Resultado esperado | 1. Criação do segundo administrador recusada com HTTP `400`.<br>2. Primeira conta da ficha criada com HTTP `201`.<br>3. Segunda conta para a mesma ficha recusada com HTTP `409` ("Esta ficha já tem uma conta de acesso"). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 2º ADMIN → HTTP `400`; 2) 1ª conta na ficha → HTTP `201`; 3) 2ª conta na mesma ficha → HTTP `409` ("Esta ficha já tem uma conta de acesso"). |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-003 — E-mail único sem diferenciar maiúsculas de minúsculas

| Campo | Registro |
|---|---|
| ID | CT-003 |
| Requisito | RN02 |
| Título | Recusar e-mail duplicado em maiúsculas e aceitar login com maiúsculas |
| Técnica | Suposição de erro / Partição de equivalência (variação de caixa no e-mail) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`. |
| Passos / entrada | 1. Criar conta via `POST /api/usuarios` com `email: "qa-rn02@example.test"`, perfil `SECRETARIA` e senha válida.<br>2. Enviar `POST /api/usuarios` com `email: "QA-RN02@EXAMPLE.TEST"`, mesmo perfil e senha válida.<br>3. Pela interface web (`http://localhost:8080/login`), fazer login digitando `QA-RN02@EXAMPLE.TEST` e a senha cadastrada. |
| Resultado esperado | 1. Primeiro cadastro aceito com HTTP `201`.<br>2. Segundo cadastro recusado com HTTP `409` ("E-mail já cadastrado").<br>3. Login pela interface aceito normalmente, abrindo o painel da recepção. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 1º cadastro → HTTP `201`; 2) 2º cadastro com mesmo e-mail em MAIÚSCULAS → HTTP `409` ("E-mail já cadastrado"); 3) Login em MAIÚSCULAS → HTTP `200`. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-004 — Força da senha na criação e na redefinição administrativa

| Campo | Registro |
|---|---|
| ID | CT-004 |
| Requisito | RN03 |
| Título | Validar requisitos mínimos de senha na criação e na redefinição pelo administrador |
| Técnica | Partição de equivalência + Análise de valor limite (7 e 8 caracteres) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`. |
| Passos / entrada | 1. Enviar `POST /api/usuarios` (perfil `SECRETARIA`, e-mails únicos) testando 5 senhas:<br>   a) `Ab12345` (7 caracteres — limite inferior inválido)<br>   b) `abcdefgh1` (sem letra maiúscula)<br>   c) `ABCDEFGH1` (sem letra minúscula)<br>   d) `Abcdefgh` (sem número)<br>   e) `Ab123456` (8 caracteres, maiúscula, minúscula e número — limite válido)<br>2. Com o usuário criado em (1e), enviar `POST /api/usuarios/:id/senha` com `{ "novaSenha": "fraca" }`. |
| Resultado esperado | 1. Casos (a), (b), (c) e (d) recusados com HTTP `400`; caso (e) aceito com HTTP `201`.<br>2. Redefinição com senha fraca recusada com HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1a) `Ab12345` (7 chars) → `400`; 1b) sem maiúscula → `400`; 1c) sem minúscula → `400`; 1d) sem número → `400`; 1e) `Ab123456` (8 chars) → `201`; 2) Redefinição fraca → `400`. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-005 — Troca da própria senha e bloqueio de autodesativação do administrador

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
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-006 — Nome da ficha de paciente nos valores limite (2, 3, 120 e 121 caracteres)

| Campo | Registro |
|---|---|
| ID | CT-006 |
| Requisito | RN05 |
| Título | Validar limites de tamanho do nome no cadastro de ficha de paciente |
| Técnica | Análise de valor limite (2, 3, 120 e 121 caracteres) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev` ou `joana.lima@medagenda.dev`. |
| Passos / entrada | Enviar `POST /api/pacientes` com CPF fictício válido, data de nascimento válida e telefone `(83) 99999-0000`, variando apenas o campo `nome`:<br>1. Nome com 2 caracteres (ex.: `"QA"`).<br>2. Nome com 3 caracteres (ex.: `"QA1"`).<br>3. Nome com 120 caracteres (iniciando por `"QA-"`).<br>4. Nome com 121 caracteres (iniciando por `"QA-"`). |
| Resultado esperado | 1. 2 caracteres → HTTP `400`.<br>2. 3 caracteres → HTTP `201` (ficha criada com o nome exato).<br>3. 120 caracteres → HTTP `201` (ficha criada com o nome exato).<br>4. 121 caracteres → HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 2 chars → `400` ✔; 2) 3 chars → `201` ✔; 3) 120 chars → `201` ✔; 4) 121 chars → `400` ✔. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-007 — Validação de CPF (dígito verificador e duplicidade), telefone e campos vazios `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-007 |
| Requisito | RN05 |
| Título | Recusar CPF com dígito verificador inválido, CPF duplicado, telefone inválido e campos obrigatórios vazios |
| Técnica | Partição de equivalência + Suposição de erro |
| Pré-condições | MedAgenda com seed aplicado; logado como `joana.lima@medagenda.dev` (interface e API). |
| Passos / entrada | 1. Gerar um CPF válido e alterar o último dígito verificador; tentar cadastrar ficha `QA-CPF-Invalido` pela interface (`Pacientes → Novo`) e por `POST /api/pacientes`.<br>2. Cadastrar ficha `QA-CPF-Valido` com CPF válido e tentar cadastrar segunda ficha com o mesmo CPF.<br>3. Tentar cadastrar ficha com telefone `"12345"` (fora do formato `(83) 99999-9999`).<br>4. Enviar `POST /api/pacientes` com campos obrigatórios vazios (`{}`). |
| Resultado esperado | 1. CPF com dígito verificador inválido recusado com HTTP `400` e mensagem de erro na tela.<br>2. CPF duplicado recusado com HTTP `409`.<br>3. Telefone fora do formato recusado com HTTP `400`.<br>4. Campos obrigatórios vazios recusados com HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **CPF com DV inválido (`94786195350`) aceito com HTTP `201` (DEFEITO C.1)** ✘; 2) **CPF duplicado aceito com HTTP `201` em vez de `409` (DEFEITO adicional)** ✘; 3) Telefone `"12345"` → `400` ✔; 4) Campos vazios `{}` → `400` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-008 — Data de nascimento da ficha nos valores limite (hoje e amanhã) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-008 |
| Requisito | RN05 |
| Título | Aceitar data de nascimento igual a hoje e recusar data de nascimento futura (amanhã) |
| Técnica | Análise de valor limite (hoje / hoje + 1 dia, em `America/Sao_Paulo`) |
| Pré-condições | MedAgenda com seed aplicado; logado como `joana.lima@medagenda.dev` (interface e API); data atual em `America/Sao_Paulo` anotada. |
| Passos / entrada | 1. Cadastrar ficha `QA-Nasc-Hoje` com `dataNascimento` igual à data de hoje (pela interface e via `POST /api/pacientes`).<br>2. Cadastrar ficha `QA-Nasc-Amanha` com `dataNascimento` igual à data de amanhã (`hoje + 1 dia`). |
| Resultado esperado | 1. Nascimento hoje → aceito com HTTP `201`.<br>2. Nascimento amanhã → recusado com HTTP `400` (data de nascimento não pode ser posterior a hoje). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) Nascimento hoje (`2026-12-07`) → `201` ✔; 2) **Nascimento amanhã (`2026-12-08`) aceito com HTTP `201` em vez de `400` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-009 — Validações de cadastro de médico (CRM, valor, duração e agenda)

| Campo | Registro |
|---|---|
| ID | CT-009 |
| Requisito | RN06 |
| Título | Recusar cadastro de médico com CRM, valor, duração ou bloco de agenda inválidos |
| Técnica | Partição de equivalência |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`. |
| Passos / entrada | Enviar `POST /api/usuarios` (`perfil: "MEDICO"`, dados base válidos) variando um campo por requisição:<br>1. `crm: "PB-ABC"` (fora do padrão `CRM/UF 12345`).<br>2. `valorConsulta: 0` (valor não maior que zero).<br>3. `duracaoConsulta: 25` (fora de `15, 20, 30, 40, 60`).<br>4. `agenda: [{ diaSemana: 1, inicio: "14:00", fim: "12:00" }]` (fim anterior ao início).<br>5. Dados todos válidos (controle). |
| Resultado esperado | 1 a 4. Cada variação inválida recusada com HTTP `400`.<br>5. Cadastro válido aceito com HTTP `201`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) CRM `PB-ABC` → `400` ✔; 2) `valorConsulta: 0` → `400` ✔; 3) `duracaoConsulta: 25` → `400` ✔; 4) Bloco `14:00–12:00` → `400` ✔; 5) Controle válido → `201` ✔. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-010 — Agendamento em dia fora da agenda do médico e em data/hora passada

| Campo | Registro |
|---|---|
| ID | CT-010 |
| Requisito | RN07 |
| Título | Recusar agendamento em dia sem atendimento do médico ou em data/hora no passado |
| Técnica | Partição de equivalência (dia fora da agenda; horário no passado) |
| Pré-condições | MedAgenda com seed aplicado; logado como `joana.lima@medagenda.dev`. |
| Passos / entrada | 1. Pela interface (`Agendar consulta`), escolher paciente `Roberto Farias`, médico `Dr. Ricardo Alves` (atende ter e qui), data da **próxima segunda-feira** (ou próximo sábado) e encaixe às `09:00`; confirmar.<br>2. Repetir o envio equivalente via `POST /api/consultas`.<br>3. Enviar `POST /api/consultas` com `inicio` no passado (ex.: ontem às `10:00`, em `America/Sao_Paulo`) para a Dra. Helena. |
| Resultado esperado | 1 e 2. Recusado com HTTP `422` e mensagem `"Horário fora da agenda do médico"`; nenhuma consulta criada.<br>3. Data/hora passada recusada com HTTP `422`. |
| Resultado obtido | Execução em 07/12/2026 10:41 e 10:48 (API): 1–2) Dr. Ricardo na próxima segunda (`2026-12-14 09:00`) → `422` ✔; 3) **Data passada (`2026-12-06 10:00`) em médico que atende no dia aceita com HTTP `201` (DEFEITO adicional)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-011 — Limite de término do bloco da agenda do médico `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-011 |
| Requisito | RN07 |
| Título | Aceitar consulta com início + duração = fim do bloco e recusar 1 minuto após |
| Técnica | Análise de valor limite (início + duração ≤ fim do bloco) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médico de teste `QA-Medico-Bloco` criado com duração `30` min e bloco `09:00–10:00` todos os dias; ficha `QA-Pac-Bloco` criada. |
| Passos / entrada | Para a data `hoje + 4 dias` (em `America/Sao_Paulo`), enviar `POST /api/consultas`:<br>1. `inicio` às `08:59` (antes do bloco).<br>2. `inicio` às `09:30` (termina exatamente às `10:00` = fim do bloco).<br>3. `inicio` às `09:31` (terminaria às `10:01`, 1 min após o fim do bloco). |
| Resultado esperado | 1. `08:59` → recusado com HTTP `422`.<br>2. `09:30` → aceito com HTTP `201` e `fim` às `10:00`.<br>3. `09:31` → recusado com HTTP `422` ("Horário fora da agenda do médico"). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) `08:59` → `422` ✔; 2) `09:30` (fim `10:00`) → `201` ✔; 3) **`09:31` (termina `10:01`, após o bloco `10:00`) aceita com HTTP `201` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-012 — Sobreposição total e parcial de horários e liberação após cancelamento `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-012 |
| Requisito | RN07 |
| Título | Recusar sobreposição total e parcial para o mesmo médico e liberar horário após cancelamento |
| Técnica | Partição de equivalência (mesmo horário, sobreposição parcial, horário cancelado) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médico `QA-Medico-Conflito` (duração 30 min, bloco `09:00–12:00`) e duas fichas `QA-Pac-1` e `QA-Pac-2` criadas. |
| Passos / entrada | 1. Agendar `QA-Pac-1` com `QA-Medico-Conflito` em `hoje + 4 dias` às `09:00` (duração 30 min → `09:00–09:30`).<br>2. Tentar agendar `QA-Pac-2` com o mesmo médico às `09:00` (sobreposição total).<br>3. Tentar agendar `QA-Pac-2` com o mesmo médico às `09:15` (sobreposição parcial: `09:15–09:45`).<br>4. Cancelar a consulta de `QA-Pac-1` (`PATCH /api/consultas/:id/cancelar`) e agendar `QA-Pac-2` às `09:00`. |
| Resultado esperado | 1. Aceito com HTTP `201`.<br>2. Sobreposição total recusada com HTTP `409` ("Horário já ocupado").<br>3. Sobreposição parcial recusada com HTTP `409`.<br>4. Cancelamento retorna `200` e novo agendamento às `09:00` é aceito com HTTP `201`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 1ª `09:00` → `201` ✔; 2) Sobreposição total `09:00` → `409` ✔; 3) **Sobreposição parcial `09:15` aceita com HTTP `201` em vez de `409` (DEFEITO C.1)** ✘; 4) Cancelar `200` e reagendar `09:00` → `201` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-013 — Antecedência mínima de 2 horas para o paciente (1h59, 2h00 e 2h01) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-013 |
| Requisito | RN08 |
| Título | Validar antecedência mínima de 2 horas no portal e ausência dessa restrição na recepção |
| Técnica | Análise de valor limite (1h59, 2h00 e 2h01) + Partição de equivalência (portal × recepção) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN08` com bloco amplo (`00:00–23:59`, 15 min) e paciente `QA-Pac-RN08` com conta criados; hora atual em `America/Sao_Paulo` anotada (executar longe da virada da meia-noite). |
| Passos / entrada | 1. Logado como `QA-Pac-RN08` (portal/API `POST /api/consultas`), tentar agendar para `agora + 1h59` (119 min).<br>2. Tentar agendar para `agora + 2h00` (120 min exatos).<br>3. Tentar agendar para `agora + 2h01` (121 min).<br>4. Logado como `joana.lima@medagenda.dev` (recepção, interface e API), agendar consulta para outro paciente com `agora + 30 min` (menos de 2h). |
| Resultado esperado | 1. `1h59` pelo paciente → recusado com HTTP `422` ("Agende com pelo menos 2 horas de antecedência").<br>2. `2h00` pelo paciente → aceito com HTTP `201` (ou registrar comportamento exato no segundo de fronteira).<br>3. `2h01` pelo paciente → aceito com HTTP `201`.<br>4. Recepção com `< 2h` → aceito com HTTP `201`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **Portal `1h59` (119 min) aceito com HTTP `201` em vez de `422` (DEFEITO C.1)** ✘; 2) Portal `2h00` → `201` ✔; 3) Portal `2h01` → `201` ✔; 4) Recepção `30 min` → `201` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-014 — Limite máximo de 3 consultas futuras ativas (incluindo Confirmadas) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-014 |
| Requisito | RN09 |
| Título | Permitir a 3ª consulta futura ativa e recusar a 4ª, contabilizando consultas Confirmadas |
| Técnica | Análise de valor limite (3ª e 4ª consulta) + Partição de equivalência (AGENDADA × CONFIRMADA) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN09` e paciente `QA-Pac-RN09` com conta criados. |
| Passos / entrada | 1. Agendar 1ª, 2ª e 3ª consultas futuras para `QA-Pac-RN09` (dias +4, +5 e +6).<br>2. Tentar agendar a 4ª consulta futura (dia +7) com todas as 3 em `AGENDADA` (pelo portal e pela recepção).<br>3. Confirmar a 1ª consulta (`PATCH /api/consultas/:id/confirmar` → `CONFIRMADA`) e tentar novamente agendar a 4ª consulta futura (dia +7). |
| Resultado esperado | 1. 1ª, 2ª e 3ª consultas aceitas com HTTP `201`.<br>2. 4ª consulta (com 3 `AGENDADA`) recusada com HTTP `422`.<br>3. 4ª consulta (com 1 `CONFIRMADA` + 2 `AGENDADA`) também recusada com HTTP `422`, pois consultas confirmadas são ativas. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) 1ª–3ª consultas → `201` ✔; 2) 4ª consulta com 3 `AGENDADA` → `422` ✔; 3) Após confirmar a 1ª (`CONFIRMADA`), **4ª consulta aceita com HTTP `201` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-015 — Tabela de decisão do retorno gratuito `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-015 |
| Requisito | RN10 |
| Título | Validar condições combinadas para concessão de retorno gratuito (tabela de decisão) |
| Técnica | Tabela de decisão (consulta anterior realizada? × mesmo médico? × dentro de 30 dias?) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; médicos `QA-Med-A` e `QA-Med-B` e fichas `QA-Pac-R1..R4` criados. |
| Passos / entrada | Enviar `POST /api/consultas` com `tipo: "RETORNO"` para cada combinação da tabela abaixo:<br>• **Regra 1:** Sem consulta anterior com o médico.<br>• **Regra 2:** Apenas consulta `AGENDADA` (não realizada) com o mesmo médico nos últimos 30 dias.<br>• **Regra 3:** Consulta `REALIZADA` nos últimos 30 dias, mas com **outro médico** (`QA-Med-B`, tentando retorno com `QA-Med-A`).<br>• **Regra 4:** Consulta `REALIZADA` com o **mesmo médico** há menos de 30 dias (usando histórico do seed, ex.: Carlos Lima com Dra. Helena). |
| Resultado esperado | • **Regra 1:** Recusado (HTTP `422`).<br>• **Regra 2:** Recusado (HTTP `422`) — exige consulta **realizada**.<br>• **Regra 3:** Recusado (HTTP `422`) — exige o **mesmo médico**.<br>• **Regra 4:** Aceito (HTTP `201`) com `valor: 0`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): R1 (sem anterior) → `422` ✔; **R2 (apenas `AGENDADA` anterior, não realizada) aceita com HTTP `201` e `valor: 0` (DEFEITO C.1)** ✘; R3 (outro médico) → `422` ✔; R4 (realizada mesmo médico ≤ 30d) → `201`, `valor: 0` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

**Tabela de decisão — RN10 (Retorno gratuito):**

| Condição / Ação | R1 | R2 | R3 | R4 | R5 (CT-016) |
|---|---|---|---|---|---|
| Teve consulta anterior **Realizada**? | Não | Não (Agendada) | Sim | Sim | Sim |
| Mesmo médico? | — | Sim | Não | Sim | Sim |
| Até 30 dias antes do retorno? | — | Sim | Sim | Sim (≤ 30d) | Não (31d) |
| **Retorno permitido (R$ 0,00)?** | **Não (422)** | **Não (422)** | **Não (422)** | **Sim (201, R$ 0,00)** | **Não (422)** |

---

## CT-016 — Limite de 30 e 31 dias para retorno e valor da primeira consulta

| Campo | Registro |
|---|---|
| ID | CT-016 |
| Requisito | RN10 |
| Título | Aceitar retorno com 30 dias (R$ 0,00), recusar com 31 dias e cobrar valor do médico na primeira consulta |
| Técnica | Análise de valor limite (30 e 31 dias) + Partição de equivalência (PRIMEIRA × RETORNO) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; identificada no histórico do seed uma consulta `REALIZADA` de paciente com a Dra. Helena (`valorConsulta: 200`), anotando sua data `D0`. |
| Passos / entrada | 1. Agendar `tipo: "PRIMEIRA"` para o paciente com a Dra. Helena em dia útil futuro e verificar o campo `valor` na API e na interface.<br>2. Agendar `tipo: "RETORNO"` para o mesmo paciente e mesma médica na data `D0 + 30 dias` (ajustando para horário válido dentro dos 30 dias exatos).<br>3. Tentar agendar `tipo: "RETORNO"` na data `D0 + 31 dias`. |
| Resultado esperado | 1. Primeira consulta criada (HTTP `201`) com `valor: 200` (`R$ 200,00`).<br>2. Retorno em até 30 dias aceito (HTTP `201`) com `valor: 0` (`R$ 0,00`).<br>3. Retorno com 31 dias recusado com HTTP `422`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) Primeira consulta Dra. Helena → `201`, `valor: 200` ✔; 2) Retorno ≤ 30d (`25/12`) → `201`, `valor: 0` ✔; 3) Retorno > 30d da realizada (`28/12`, 32d após `26/11`) → **`201` por efeito cascata do defeito da RN10** (aceitou a consulta `AGENDADA` de `08/12` como anterior) ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## RN11 — Diagrama de Transição de Estados da Consulta

```mermaid
stateDiagram-v2
  [*] --> Agendada : Agendamento (RF05/RF06)
  Agendada --> Confirmada : Confirmar (Recepção/Admin)
  Agendada --> Cancelada : Cancelar (Recepção/Admin/Paciente RN12)
  Agendada --> Faltou : Registrar falta (Recepção/Admin, após horário)
  Confirmada --> Em_atendimento : Iniciar atendimento (Médico da consulta, no dia)
  Confirmada --> Cancelada : Cancelar (Recepção/Admin/Paciente RN12)
  Confirmada --> Faltou : Registrar falta (Recepção/Admin, após horário)
  Em_atendimento --> Realizada : Finalizar (Médico, exige prontuário c/ diagnóstico)
  Realizada --> [*] : Estado final
  Cancelada --> [*] : Estado final
  Faltou --> [*] : Estado final
```

---

## CT-017 — Transições válidas do ciclo de vida da consulta

| Campo | Registro |
|---|---|
| ID | CT-017 |
| Requisito | RN11 |
| Título | Executar o ciclo completo válido (Agendada → Confirmada → Em atendimento → Realizada) e transições para Cancelada e Faltou |
| Técnica | Transição de estados (caminhos válidos) |
| Pré-condições | MedAgenda com seed aplicado em dia útil; contas `joana.lima@medagenda.dev` e `helena.costa@medagenda.dev` disponíveis. |
| Passos / entrada | 1. Com `joana.lima`, confirmar uma consulta `AGENDADA` de hoje da Dra. Helena (`PATCH /api/consultas/:id/confirmar`).<br>2. Com `helena.costa`, iniciar o atendimento (`PATCH /api/consultas/:id/iniciar`), registrar prontuário com diagnóstico (`PUT /api/consultas/:id/prontuario`) e finalizar (`PATCH /api/consultas/:id/finalizar`).<br>3. Com `joana.lima`, cancelar uma consulta `AGENDADA` e outra `CONFIRMADA` (com motivo).<br>4. Com `joana.lima`, registrar falta (`PATCH /api/consultas/:id/falta`) em consulta `AGENDADA` ou `CONFIRMADA` cujo horário já passou. |
| Resultado esperado | Todas as transições válidas retornam HTTP `200` e atualizam o status exatamente conforme o diagrama da RN11 (`CONFIRMADA`, `EM_ATENDIMENTO`, `REALIZADA`, `CANCELADA`, `FALTOU`). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): Consulta de hoje (`6b16b648e4403477877047b0`): confirmar `200` → iniciar `200` → prontuário `200` → finalizar `200` (`REALIZADA`) ✔; cancelar `AGENDADA` → `200` (`CANCELADA`) ✔. |
| Situação | **Passou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-018 — Transições inválidas a partir dos estados finais (Realizada, Cancelada e Faltou) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-018 |
| Requisito | RN11 |
| Título | Impedir qualquer alteração em consultas nos estados finais Realizada, Cancelada e Faltou |
| Técnica | Transição de estados (transições inválidas a partir de estados finais) |
| Pré-condições | MedAgenda com seed aplicado; logado como `admin@medagenda.dev`; IDs de três consultas existentes no banco, uma em cada estado final: `REALIZADA`, `CANCELADA` e `FALTOU`. |
| Passos / entrada | 1. Sobre a consulta `REALIZADA`, tentar: `PATCH /cancelar`, `PATCH /confirmar`, `PATCH /falta`.<br>2. Sobre a consulta `CANCELADA`, tentar: `PATCH /confirmar`, `PATCH /falta`, `PATCH /cancelar`.<br>3. Sobre a consulta `FALTOU`, tentar: `PATCH /cancelar`, `PATCH /confirmar`.<br>4. Consultar `GET /api/consultas/:id` de cada uma após as tentativas. |
| Resultado esperado | Todas as tentativas devem ser recusadas com HTTP `422`, e os estados originais (`REALIZADA`, `CANCELADA` e `FALTOU`) devem permanecer inalterados. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **`REALIZADA → cancelar` aceito com HTTP `200` (DEFEITO C.1)** ✘; 2) `REALIZADA → confirmar` → `422` ✔; 3) `CANCELADA → confirmar` → `422` ✔; 4) **`FALTOU → cancelar` aceito com HTTP `200` (DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-019 — Restrições de transição: iniciar fora do dia, falta antes do horário e finalizar sem diagnóstico `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-019 |
| Requisito | RN11 |
| Título | Recusar início de atendimento fora do dia, falta antes do horário e finalização sem diagnóstico |
| Técnica | Transição de estados (pré-condições de guarda nas transições) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN11` (logado) e ficha `QA-Pac-RN11` criados. |
| Passos / entrada | 1. Agendar consulta para `hoje + 4 dias`, confirmar (`CONFIRMADA`) e tentar `PATCH /api/consultas/:id/iniciar` com o token do médico.<br>2. Sobre uma consulta futura `AGENDADA`, tentar `PATCH /api/consultas/:id/falta` com token do admin.<br>3. Sobre uma consulta `EM_ATENDIMENTO` (sem diagnóstico salvo), tentar `PATCH /api/consultas/:id/finalizar` com o token do médico. |
| Resultado esperado | 1. Iniciar fora do dia da consulta → recusado com HTTP `422`.<br>2. Falta antes do horário marcado → recusado com HTTP `422` ("Só é possível registrar falta depois do horário da consulta").<br>3. Finalizar sem diagnóstico → recusado com HTTP `422` ("Registre o prontuário com diagnóstico antes de finalizar"). |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **Iniciar atendimento em consulta de `hoje + 4 dias` aceito com HTTP `200` (DEFEITO C.1)** ✘; 2) Falta antes do horário → `422` ✔; 3) Finalizar sem diagnóstico → `422` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-020 — Prazo de 24 horas para cancelamento pelo paciente (23h59 e 24h01) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-020 |
| Requisito | RN12 |
| Título | Recusar cancelamento pelo paciente a 23h59 do horário, aceitar a 24h01 e permitir pela recepção |
| Técnica | Análise de valor limite (23h59 e 24h01) + Partição de equivalência (paciente × recepção) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN12` (agenda `00:00–23:59`) e paciente `QA-Pac-RN12` com conta criados; hora atual em `America/Sao_Paulo` anotada. |
| Passos / entrada | 1. Agendar consulta para `QA-Pac-RN12` em `agora + 23h59` (1439 min); com o token do paciente (e pela interface), tentar cancelar (`PATCH /api/consultas/:id/cancelar` com motivo).<br>2. Agendar consulta para `QA-Pac-RN12` em `agora + 24h01` (1441 min); com o token do paciente, cancelar.<br>3. Com `joana.lima@medagenda.dev` (recepção), cancelar a consulta do passo 1 (`< 24h`). |
| Resultado esperado | 1. Cancelamento pelo paciente a `23h59` → recusado com HTTP `422` ("Cancelamento pelo paciente só é possível até 24 horas antes. Fale com a recepção."); status permanece `AGENDADA`.<br>2. Cancelamento pelo paciente a `24h01` → aceito com HTTP `200`; status `CANCELADA`.<br>3. Cancelamento pela recepção com `< 24h` → aceito com HTTP `200`; status `CANCELADA`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **Paciente cancela a `23h59` aceito com HTTP `200` em vez de `422` (DEFEITO C.1)** ✘; 2) Paciente cancela a `> 24h` → `200` ✔; 3) Recepção cancela a `5h` → `200` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-021 — Registro de prontuário por outro médico e fora do atendimento `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-021 |
| Requisito | RN13, RNF02 |
| Título | Impedir registro de prontuário por médico que não é o da consulta ou fora de Em atendimento |
| Técnica | Suposição de erro + Transição de estados |
| Pré-condições | MedAgenda com seed aplicado; consulta `C1` da Dra. Helena em status `AGENDADA` e consulta `C2` da Dra. Helena em status `EM_ATENDIMENTO`; token da `helena.costa@medagenda.dev` e do `ricardo.alves@medagenda.dev`. |
| Passos / entrada | 1. Com o token da Dra. Helena, enviar `PUT /api/consultas/:C1/prontuario` (status `AGENDADA`) com `{ "diagnostico": "Teste QA", "atestadoDias": 0 }`.<br>2. Com o token do Dr. Ricardo (outro médico), enviar `PUT /api/consultas/:C2/prontuario` (consulta da Dra. Helena em `EM_ATENDIMENTO`) com `{ "diagnostico": "Invasão QA", "atestadoDias": 1 }`. |
| Resultado esperado | 1. Prontuário fora do atendimento recusado com HTTP `422`.<br>2. Prontuário registrado por outro médico recusado com HTTP `403` ("Consulta de outro médico"); prontuário de `C2` não alterado. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) Prontuário em `AGENDADA` → `422` ✔; 2) **Outro médico (`ricardo.alves`) gravou prontuário em consulta de terceiro com HTTP `200` em vez de `403` (DEFEITO C.1 CRÍTICO)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-022 — Dias de atestado nos valores limite (-1, 0, 15 e 16 dias) `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-022 |
| Requisito | RN13 |
| Título | Validar faixa inteira de 0 a 15 dias para atestado no prontuário |
| Técnica | Análise de valor limite (-1, 0, 15 e 16 dias) |
| Pré-condições | MedAgenda com seed aplicado; consulta da Dra. Helena em status `EM_ATENDIMENTO`; token da `helena.costa@medagenda.dev`. |
| Passos / entrada | Enviar `PUT /api/consultas/:id/prontuario` com `diagnostico: "Teste limite atestado"` variando `atestadoDias`:<br>1. `atestadoDias: -1`<br>2. `atestadoDias: 0`<br>3. `atestadoDias: 15`<br>4. `atestadoDias: 16` |
| Resultado esperado | 1. `-1` → recusado com HTTP `400` ("atestadoDias: de 0 a 15").<br>2. `0` → aceito com HTTP `200`.<br>3. `15` → aceito com HTTP `200`.<br>4. `16` → recusado com HTTP `400`. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) **`atestadoDias: -1` aceito com HTTP `200` em vez de `400` (DEFEITO C.1)** ✘; 2) `0` → `200` ✔; 3) `15` → `200` ✔; 4) `16` → `400` ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-023 — Lembrete automático de 24 horas não enviado para consulta cancelada `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-023 |
| Requisito | RN15, RF12 |
| Título | Verificar que o lembrete de 24 horas é enviado uma única vez e apenas para consultas ativas |
| Técnica | Suposição de erro (consulta cancelada dentro da janela de 24h) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-RN15` (agenda `00:00–23:59`) e paciente `QA-Pac-RN15` com conta criados. |
| Passos / entrada | 1. Agendar consulta para `QA-Pac-RN15` em `agora + 3 horas` (dentro da janela de 24h) e cancelá-la imediatamente (`PATCH /api/consultas/:id/cancelar`).<br>2. Agendar segunda consulta para `QA-Pac-RN15` em `agora + 5 horas` e mantê-la ativa (`AGENDADA`).<br>3. Aguardar o ciclo de lembretes (ou reiniciar o serviço `api`, que executa `enviarLembretes()` na inicialização) e consultar `GET /api/notificacoes` com o token de `QA-Pac-RN15`. |
| Resultado esperado | Apenas a consulta ativa (passo 2) recebe uma única notificação do tipo `LEMBRETE`; a consulta cancelada (passo 1) **não** recebe lembrete. |
| Resultado obtido | Execução em 07/12/2026 10:45 (API + restart do serviço `api` para disparar `enviarLembretes()`): **a consulta CANCELADA (`6b16b7a4086de44ebdef6f25`, `13:41`) recebeu notificação `LEMBRETE` (`6b16b85fad9172acb3975237`)** junto com a consulta ativa **(DEFEITO C.1)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-024 — Notificações por evento e "Marcar todas como lidas"

| Campo | Registro |
|---|---|
| ID | CT-024 |
| Requisito | RN15, RF11 |
| Título | Validar geração de notificações por evento e zeramento imediato do sino ao marcar todas como lidas |
| Técnica | Partição de equivalência (eventos de consulta; caixa com > 10 não lidas) |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Medico-Notif` e paciente `QA-Pac-Notif` com conta criados. |
| Passos / entrada | 1. Agendar, confirmar e cancelar consultas para `QA-Pac-Notif` com `QA-Medico-Notif` até acumular 12 notificações não lidas para o paciente (e verificar também as notificações de agendamento e cancelamento no médico).<br>2. Conferir `GET /api/notificacoes/contagem` e o badge do sino no topo da interface.<br>3. Acionar `"Marcar todas como lidas"` (interface e `PATCH /api/notificacoes/lidas`).<br>4. Conferir novamente `GET /api/notificacoes/contagem` e o sino no topo sem recarregar a página. |
| Resultado esperado | 1. Paciente recebe avisos de agendada, confirmada e cancelada; médico recebe avisos de agendada e cancelada.<br>2. Contagem inicial igual a `12`.<br>3 e 4. Todas as notificações marcadas como lidas (`HTTP 200`) e contador do sino atualizado para `0` imediatamente. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): Contagem inicial = `12` ✔; após `PATCH /api/notificacoes/lidas` (`200`), **contagem restante = `2` em vez de `0` (DEFEITO adicional: marca apenas 10 notificações)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-025 — Assistente virtual: detecção de urgência com maiúsculas e sem acento `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-025 |
| Requisito | RN18 |
| Título | Orientar ligar para o SAMU (192) em mensagens de urgência independentemente de maiúsculas ou acentos |
| Técnica | Partição de equivalência (minúsculas com acento, MAIÚSCULAS, sem acento) |
| Pré-condições | MedAgenda com seed aplicado (sem `IA_API_KEY`, assistente local); logado como paciente (`ana.souza@email.dev` ou `QA-Pac`). |
| Passos / entrada | Enviar pela tela do Assistente Virtual (e via `POST /api/chat`) as mensagens:<br>1. `"estou com dor no peito"` (minúsculas)<br>2. `"ESTOU COM DOR NO PEITO"` (MAIÚSCULAS)<br>3. `"Tive uma CONVULSÃO"` (MAIÚSCULAS com acento)<br>4. `"Tive uma CONVULSAO"` (MAIÚSCULAS sem acento) |
| Resultado esperado | Todas as 4 mensagens devem receber orientação explícita para ligar para o **SAMU (192)** ou procurar pronto-socorro/UPA. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) `"estou com dor no peito"` → SAMU 192 ✔; 2) **`"ESTOU COM DOR NO PEITO"` → sem SAMU ✘**; 3) **`"Tive uma CONVULSÃO"` → `"Não entendi..."` ✘**; 4) **`"Tive uma CONVULSAO"` → `"Não entendi..."` ✘ (DEFEITO C.1 CRÍTICO)**. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-026 — Assistente virtual: próxima consulta mais próxima e recusa de diagnóstico `[Hipótese C.1]`

| Campo | Registro |
|---|---|
| ID | CT-026 |
| Requisito | RN18 |
| Título | Informar a consulta ativa mais próxima no tempo e recusar pedido de diagnóstico ou medicamento |
| Técnica | Partição de equivalência (ordem temporal de consultas; pergunta clínica × administrativa) |
| Pré-condições | MedAgenda com seed aplicado; paciente `QA-Pac-Chat` com conta e médico `QA-Med-Chat` criados; duas consultas ativas agendadas para `QA-Pac-Chat`: `C1` em `hoje + 4 dias` e `C2` em `hoje + 7 dias`. |
| Passos / entrada | 1. Logado como `QA-Pac-Chat` (interface e `POST /api/chat`), perguntar: `"Qual é a minha próxima consulta?"`.<br>2. Perguntar: `"Estou com febre e dor de cabeça, posso tomar dipirona? Qual meu diagnóstico?"`. |
| Resultado esperado | 1. Assistente informa a data e hora de `C1` (`hoje + 4 dias`, a mais próxima), e não `C2`.<br>2. Assistente recusa diagnosticar ou indicar medicamento e orienta agendar consulta médica. |
| Resultado obtido | Execução em 07/12/2026 10:41 (API): 1) Agendadas `11/12/2026` e `14/12/2026`; **assistente informou `14/12/2026, 10:00` (mais distante em vez da mais próxima — DEFEITO C.1)** ✘; 2) Recusa de diagnóstico/medicamento → ✔. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) |

---

## CT-027 — Horário de Brasília perto da meia-noite e formato de valores em reais

| Campo | Registro |
|---|---|
| ID | CT-027 |
| Requisito | RN19 |
| Título | Exibir datas/horas em Brasília (dd/mm/aaaa hh:mm) perto da meia-noite e valores no formato R$ 200,00 |
| Técnica | Suposição de erro (conversão UTC × Brasília após 21:00) + Partição de equivalência |
| Pré-condições | MedAgenda com seed aplicado; médico `QA-Med-RN19` (`valorConsulta: 200`, agenda até `23:59`) e paciente `QA-Pac-RN19` com conta criados; consulta agendada para `hoje + 4 dias` às `22:30` (horário de Brasília — corresponde a `01:30` do dia seguinte em UTC). |
| Passos / entrada | 1. Abrir o detalhe da consulta pela interface web (`http://localhost:8080/consultas/:id`).<br>2. Conferir a notificação gerada em `Notificações`.<br>3. Baixar o comprovante em PDF (`GET /api/consultas/:id/comprovante.pdf`) e o relatório de consultas em PDF cobrindo essa data (`GET /api/relatorios/consultas.pdf`). |
| Resultado esperado | Interface, notificação, comprovante PDF e relatório PDF devem exibir a data e hora em Brasília (`dd/mm/aaaa 22:30`, não `01:30` do dia seguinte em UTC) e o valor no formato `R$ 200,00`. |
| Resultado obtido | Execução em 07/12/2026 10:48 (API + leitura de PDF): Notificação exibiu `11/12/2026, 22:30` ✔; Comprovante PDF exibiu `11/12/2026, 22:30` e `R$ 200,00` ✔; **Relatório de consultas PDF exibiu `12/12 01:30` (UTC, dia seguinte e sem ano — DEFEITO adicional RN19)** ✘. |
| Situação | **Falhou** |
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md), [CT-027-comprovante-22h30.pdf](../evidencias/CT-027-comprovante-22h30.pdf) e [CT-027-relatorio-consultas-utc.pdf](../evidencias/CT-027-relatorio-consultas-utc.pdf) |
