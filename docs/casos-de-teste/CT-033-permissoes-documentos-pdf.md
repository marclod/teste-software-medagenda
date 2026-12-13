# CT-033 · Baixar documentos de consulta por perfil

| Campo | Registro |
|---|---|
| ID | CT-033 |
| Requisito | Matriz 2.1, linha 11, e RN14 |
| Título | Baixar documentos de consulta por perfil |
| Técnica | Tabela de decisão |
| Pré-condições | Consulta agendada com comprovante e consulta realizada com prescrição e atestado fictícios. Separe sessões dos quatro perfis e use vínculos autorizados. |
| Passos / entrada | Em cada sessão, confira os botões de documentos disponíveis e faça o download no canal previsto. Confirme o tipo PDF e o título. Repita pela API usando os testes de permissões e de conteúdo como referência. |
| Resultado esperado | Administrador pode baixar os documentos disponíveis. Secretária não baixa. Médico e paciente baixam somente documentos das próprias consultas. Comprovante está disponível para qualquer consulta autorizada. Receita e atestado exigem consulta realizada e dados correspondentes. |
| Resultado obtido | 07/12/2026. Administrador, médico e paciente baixaram receita e atestado esperados em consultas dentro do próprio escopo de cada sessão, pela interface e pela API. A API retornou HTTP 403 para a recepção e a interface não ofereceu os PDFs a esse perfil. O comprovante já havia passado na rodada anterior. Os downloads foram conferidos pelo tipo de conteúdo e pela assinatura PDF. |
| Situação | **Passou** |
| Evidência | [Cobertura complementar](../evidencias/cobertura-complementar-ct028-042-2026-12-07/README.md#ct-033) · [Rodada anterior](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-033) |
