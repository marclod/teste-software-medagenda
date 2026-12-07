# CT-002 — Único administrador e no máximo uma conta por ficha de paciente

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
