# CT-021 — Registro de prontuário por outro médico e fora do atendimento `[Hipótese C.1]`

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
| Evidência | [rodada1-api-CT002-027.md](../evidencias/rodada1-api-CT002-027.md) · [issue DEF-002](https://github.com/marclod/teste-software-medagenda/issues/7) · [rodada2-reteste (2 de 2)](../evidencias/rodada2-reteste-CT002-027.md) |
