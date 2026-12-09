# CT-047 · Uso só com o teclado

| Campo | Registro |
|---|---|
| ID | CT-047 |
| Requisito | RNF04 |
| Título | Usar as 4 telas do RNF04 sem mouse |
| Técnica | Partição de equivalência (4 telas, ações feitas só com o teclado) |
| Pré-condições | MedAgenda com seed aplicado; mouse sem uso durante o teste. |
| Passos / entrada | Usar só Tab, Shift+Tab, Enter, Espaço e setas:<br>1. Login: preencher e-mail e senha e entrar.<br>2. Agendar consulta: escolher médico, data e horário e confirmar.<br>3. Notificações: marcar uma e depois todas como lidas.<br>4. Assistente: escrever uma pergunta e enviar. |
| Resultado esperado | Todas as ações concluídas; o foco fica sempre visível e segue a ordem da tela; nenhum elemento prende o foco. |
| Resultado obtido | Execução manual em 07/12/2026 às 23:40 (Firefox, perfil Paciente `luiza.costa@email.dev`), sem uso do mouse. Login, agendamento com a Dra. Helena Costa para 08/12/2026, marcação de uma notificação e de todas como lidas e envio de pergunta ao assistente concluídos só com Tab, Shift+Tab, Enter, Espaço e setas ✔. O foco ficou visível (contorno) em todas as telas, seguiu a ordem da tela e nenhum elemento prendeu o foco ✔. |
| Situação | **Passou** |
| Evidência | [ct-047-teclado.mp4](../evidencias/rodada-ct043-057-2026-12-07/prints/ct-047-teclado.mp4) |
