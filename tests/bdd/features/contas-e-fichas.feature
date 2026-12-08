# language: pt
Funcionalidade: Contas de acesso e fichas de pacientes

  @RN02
  Cenário: O e-mail é único mesmo com mudança de maiúsculas e minúsculas
    Dado uma conta de teste cadastrada
    Quando cadastro outra conta com o mesmo e-mail em maiúsculas
    Então o cadastro retorna HTTP 409

  @RN04 @defeito @DEF-001 @issue-2
  Cenário: Uma conta desativada não pode entrar
    Dado uma conta de teste desativada pelo administrador
    Quando tento entrar com a conta desativada
    Então o login é recusado e nenhum token é emitido

  @RN05
  Esquema do Cenário: O nome da ficha tem de 3 a 120 caracteres
    Quando cadastro uma ficha de paciente com nome de <tamanho> caracteres
    Então o cadastro retorna HTTP <status>

    Exemplos:
      | tamanho | status |
      | 2       | 400    |
      | 3       | 201    |
      | 120     | 201    |
      | 121     | 400    |
