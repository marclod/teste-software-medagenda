# CT-029 · Cadastrar, editar e consultar fichas por perfil

| Campo | Registro |
|---|---|
| ID | CT-029 |
| Requisito | Matriz 2.1, linhas 3 e 4 |
| Título | Cadastrar, editar e consultar fichas por perfil |
| Técnica | Tabela de decisão |
| Pré-condições | Duas fichas fictícias e pelo menos uma consulta vinculada ao médico de teste. Separe a sessão de cada perfil e use dados novos em cada cadastro. |
| Passos / entrada | Na tela Pacientes, verifique cadastro, edição e leitura. Cadastre uma ficha fictícia com administrador e outra com recepção. Edite o nome e reabra cada ficha para conferir a persistência. Repita as verificações de permissão na API pelos fluxos regulares, comparando o estado antes e depois. Para médico e paciente, use os registros vinculados ao atendimento e ao próprio perfil. |
| Resultado esperado | Administrador e secretária podem cadastrar, editar e ver todas as fichas. O médico apenas consulta as fichas dos seus pacientes. O paciente consulta apenas a própria ficha em Meu perfil. A API recusa as operações de escrita fora da matriz. |
| Resultado obtido | 07/12/2026. O médico viu apenas a ficha fictícia vinculada ao seu atendimento e abriu a ficha em modo de leitura. O paciente conferiu a própria ficha em Meu perfil. A rodada anterior já havia validado cadastro e edição por administrador e recepção e as permissões da API. Foram usados vínculos e fichas fictícios independentes. |
| Situação | **Passou** |
| Evidência | [Cobertura complementar](../evidencias/cobertura-complementar-ct028-042-2026-12-07/README.md#ct-029) · [Rodada anterior](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-029) |
