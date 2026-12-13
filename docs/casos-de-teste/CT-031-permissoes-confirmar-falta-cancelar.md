# CT-031 · Confirmar, registrar falta e cancelar por perfil

| Campo | Registro |
|---|---|
| ID | CT-031 |
| Requisito | Matriz 2.1, linhas 7 e 8, RN11 e RN12 |
| Título | Confirmar, registrar falta e cancelar por perfil |
| Técnica | Tabela de decisão |
| Pré-condições | Prepare consultas fictícias separadas para confirmação, falta após o horário e cancelamento. Para o portal, use consulta própria com mais de 24 horas de antecedência. |
| Passos / entrada | Na agenda ou no detalhe da consulta, confira as opções de confirmar, registrar falta e cancelar. Repita as operações previstas na API e verifique o estado resultante. Faça o controle de falta antes do horário em uma consulta diferente. |
| Resultado esperado | Administrador e secretária podem confirmar, registrar falta após o horário e cancelar conforme o estado. Médico não realiza essas três operações. Paciente cancela somente sua consulta e respeita a antecedência da RN12. A alteração aparece no estado correto. |
| Resultado obtido | 07/12/2026. Administrador e recepção confirmaram, cancelaram e registraram falta após o horário. O paciente não recebeu controles de confirmação ou falta. Seu cancelamento com 24h01 passou. Com aproximadamente 23h59, o sistema também aceitou a ação com HTTP 200 e situação Cancelada, quando deveria retornar HTTP 422 e preservar Agendada. As consultas usadas no limite e nos controles eram fictícias e independentes. |
| Situação | **Falhou** |
| Evidência | [Cobertura complementar](../evidencias/cobertura-complementar-ct028-042-2026-12-07/README.md#ct-031) · [Rodada anterior](../evidencias/rodada-ct028-042-2026-12-07/README.md#ct-031) · [DEF-023 (#31)](https://github.com/marclod/teste-software-medagenda/issues/31) |
