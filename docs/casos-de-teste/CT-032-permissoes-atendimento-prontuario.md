# CT-032 · Atendimento e visibilidade do prontuário

| Campo | Registro |
|---|---|
| ID | CT-032 |
| Requisito | Matriz 2.1, linhas 9 e 10, e RNF02 |
| Título | Atendimento e visibilidade do prontuário |
| Técnica | Tabela de decisão |
| Pré-condições | Massa fictícia de consulta confirmada no dia com vínculo ao médico executante e consulta realizada com prontuário fictício. Use sessões individuais dos quatro perfis. |
| Passos / entrada | Pelo fluxo regular do médico vinculado, registre e finalize o atendimento de teste. Confirme o resultado em UI e API. Confira quais perfis têm acesso ao prontuário previsto para a sessão, usando consultas fictícias vinculadas conforme a matriz. |
| Resultado esperado | Somente o médico executa atendimento e registra prontuário nas próprias consultas. Administrador pode ver o prontuário. Secretária não o recebe. Médico e paciente veem apenas os prontuários das próprias consultas. |
| Resultado obtido | 07/12/2026. Na API, o teste de visibilidade do prontuário divergiu na sessão de recepção em duas rodadas. O fluxo do médico na interface concluiu atendimento e gerou receita. |
| Situação | **Falhou** |
| Evidência | [Rodada local](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-032) · [DEF-014 (#22)](https://github.com/marclod/teste-software-medagenda/issues/22) |
