# CT-037 · Validar conteúdo e disponibilidade dos PDFs

| Campo | Registro |
|---|---|
| ID | CT-037 |
| Requisito | RF09 e RN14 |
| Título | Validar conteúdo e disponibilidade dos PDFs |
| Técnica | Partição de equivalência por estado e dados do documento |
| Pré-condições | Consultas fictícias agendada e realizada. A realizada deve ter a identificação do paciente, CRM, prescrição e dias de atestado conhecidos. Use uma conta autorizada. |
| Passos / entrada | Baixe comprovante da agendada e da realizada. Baixe receita e atestado da realizada e use pdf-parse para ler o texto. Compare título, clínica, paciente e data em dd/mm/aaaa. Confira valor aplicável no comprovante e o nome/CRM do médico na receita e no atestado. Verifique também indisponibilidade de receita e atestado sem as condições da regra. |
| Resultado esperado | Os PDFs contêm os dados da consulta e são entregues somente quando disponíveis para aquele tipo. Comprovante pode existir em qualquer situação. Receita exige consulta realizada e prescrição. Atestado exige consulta realizada e dias de atestado. |
| Resultado obtido | 07/12/2026. Em consulta realizada, a receita ficou indisponível sem prescrição e o atestado ficou indisponível sem dias, inclusive quando faltavam ambos os conteúdos. A API retornou HTTP 404 e a interface informou a indisponibilidade. Os controles com dados válidos geraram PDF e o comprovante continuou disponível. Os campos de identificação e demais verificações de conteúdo já constavam na primeira rodada. |
| Situação | **Passou** |
| Evidência | [Cobertura complementar](../evidencias/cobertura-complementar-ct028-042-2026-12-07/README.md#ct-037) · [Rodada anterior](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-037) |
