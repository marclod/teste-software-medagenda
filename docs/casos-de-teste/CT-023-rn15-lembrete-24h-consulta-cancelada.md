# CT-023 — Lembrete automático de 24 horas não enviado para consulta cancelada `[Hipótese C.1]`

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
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-028](https://github.com/marclod/teste-software-medagenda/issues/39) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
