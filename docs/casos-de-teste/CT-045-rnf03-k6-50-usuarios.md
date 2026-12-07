# CT-045 · Desempenho com 50 usuários simultâneos

| Campo | Registro |
|---|---|
| ID | CT-045 |
| Requisito | RNF03 |
| Título | Horários livres e agenda do dia com p95 abaixo de 800 ms e menos de 1% de erros |
| Técnica | Teste de carga (k6) |
| Pré-condições | MedAgenda com seed aplicado; k6 instalado; script em `tests/carga`. |
| Passos / entrada | 1. Cada usuário virtual faz login uma vez e repete: `GET /api/medicos/:id/horarios?data=<próximo dia útil>` e `GET /api/consultas?data=<hoje>`.<br>2. Rodar com 50 usuários virtuais por 1 minuto.<br>3. Thresholds do script: `http_req_duration: p(95)<800` e `http_req_failed: rate<0.01`. |
| Resultado esperado | k6 termina com os dois thresholds aprovados (✓). |
| Resultado obtido | [preenchido na execução] |
| Situação | Pendente |
| Evidência | [resumo do k6 em `docs/evidencias/` após execução] |
