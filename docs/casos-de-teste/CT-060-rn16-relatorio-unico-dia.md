# CT-060 — Relatório de consultas com período de 1 único dia (`inicio == fim`)

| Campo | Registro |
|---|---|
| ID | CT-060 |
| Requisito | RN16, RF15 *(derivado da sessão exploratória SE-02)* |
| Título | Verificar que o relatório de consultas com `inicio == fim` inclui as consultas do dia |
| Técnica | Análise de valor limite (intervalo mínimo de 1 dia: `inicio == fim`) |
| Pré-condições | MedAgenda com seed aplicado em dia útil (`08/12/2026`, com consultas cadastradas no dia de hoje); logado como `admin@medagenda.dev`. |
| Passos / entrada | 1. Confirmar em `GET /api/consultas?data=<hoje>` a quantidade de consultas cadastradas para hoje.<br>2. Consultar `GET /api/relatorios/consultas?inicio=<hoje>&fim=<hoje>`. |
| Resultado esperado | Conforme a **RN16** ("o período inclui o dia inicial e o dia final"), o relatório deve retornar HTTP `200` com `total` igual à quantidade de consultas do dia (maior que `0`). |
| Resultado obtido | Execução em 08/12/2026 14:36 (API): havia **`6` consultas reais** em `2026-12-08`, mas `GET /api/relatorios/consultas?inicio=2026-12-08&fim=2026-12-08` retornou HTTP `200` com **`total: 0`** (o filtro `$lt: fim` gera intervalo vazio quando `inicio == fim`) ✘. |
| Situação | **Falhou** |
| Evidência | [Sessão exploratória SE-02](../exploratorios/sessao-02-relatorios-e-pdfs.md) · [issue DEF-015](https://github.com/marclod/teste-software-medagenda/issues/23) |
