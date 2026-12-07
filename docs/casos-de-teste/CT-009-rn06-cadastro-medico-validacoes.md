# CT-009 — Validações de cadastro de médico (CRM, valor, duração e agenda)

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
