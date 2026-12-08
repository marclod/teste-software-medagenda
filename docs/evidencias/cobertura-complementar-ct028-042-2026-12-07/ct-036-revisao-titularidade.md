# CT-036 — Revisão de titularidade e testes de controle

Execução em 07/12/2026 às 15h54 (America/Sao_Paulo), com massa fictícia no
Docker isolado do MedAgenda. A Matriz de Permissões 2.1 e o RNF02
orientam a verificação de acesso às consultas conforme o perfil e o vínculo do paciente.

## Testes de controle

| Verificação | Resultado |
|---|---|
| Duas sessões de paciente consultam a própria ficha, a listagem e o detalhe vinculados. | Passou (2 verificações) |
| Duas sessões médicas consultam as fichas e consultas vinculadas aos respectivos atendimentos. | Passou (2 verificações) |
| Paciente vinculado encontra a consulta na data selecionada. | Passou |
| Paciente sem consulta mantém lista vazia, inclusive ao selecionar a data usada no controle. | Passou |
| API exige sessão autenticada para a listagem e a ficha própria. | Passou (HTTP 401) |

[Relatório JUnit dos sete testes](relatorios/jest-api-ct036-controles.xml)

## Revisão estática

A análise da estrutura do código verificou o filtro consumido pela consulta de
listagem. Há uma atribuição de titularidade a partir da sessão autenticada. Essa
atribuição depende de uma condição adicional e existe outra atribuição
condicional ao mesmo critério de escopo. Assim, pelo código, o vínculo
autenticado do paciente não é obrigatório em todos os caminhos analisados.

O comportamento exigido pela matriz é vincular o escopo à sessão autenticada
em todas as combinações de filtro. A evidência acima registra a divergência
estática desse controle. SHA-256 do código revisado: `9ac21dc56f7422332ed40bfb768ff015e0325f7750f6b3773f67ca13f6370362`.

## Situação

**Bloqueado para a hipótese C.1.** Os sete controles dinâmicos passaram. A
hipótese específica de acesso indevido entre contas continua sem confirmação
em execução. O achado estático permanece registrado para a triagem de
segurança da equipe.
