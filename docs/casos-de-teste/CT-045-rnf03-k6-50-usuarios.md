# CT-045 · Desempenho com 50 usuários simultâneos

| Campo | Registro |
|---|---|
| ID | CT-045 |
| Requisito | RNF03 |
| Título | Horários livres e agenda do dia com p95 abaixo de 800 ms e menos de 1% de erros |
| Técnica | Análise de valor limite (p95 de 800 ms e 1% de erros com 50 usuários) |
| Pré-condições | MedAgenda com seed aplicado; k6 v2.4.0 instalado; script `tests/carga/carga-agenda.js`. |
| Passos / entrada | 1. No `setup`, login da recepção (`joana.lima@medagenda.dev`) e da médica (`helena.costa@medagenda.dev`).<br>2. Cada usuário virtual repete: `GET /api/medicos/:id/horarios?data=<próximo dia útil>` (Dra. Helena) e `GET /api/consultas?data=<hoje>`, com 1 s de pausa.<br>3. Carga: sobe de 0 a 50 usuários em 15 s, mantém 50 por 1 min e desce em 15 s.<br>4. Thresholds do script: `http_req_duration: p(95)<800` e `http_req_failed: rate<0.01`. |
| Resultado esperado | k6 termina com os dois thresholds aprovados (✓). |
| Resultado obtido | Execução em 07/12/2026 18:04: `p(95)<800` ✓ com **p95 = 7,13 ms**; `rate<0.01` ✓ com **0,00% de erros** (0 de 7.497 requisições (2 por iteração e 3 do setup)). 3.747 iterações, 50 usuários no pico, 100% dos checks com status 200. |
| Situação | **Passou** |
| Evidência | [Relatório HTML do k6](../evidencias/rodada-ct043-057-2026-12-07/relatorios/k6-relatorio.html) e [resumo JSON](../evidencias/rodada-ct043-057-2026-12-07/relatorios/k6-resumo.json) |
