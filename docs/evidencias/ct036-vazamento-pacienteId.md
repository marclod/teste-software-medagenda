# Evidência Dinâmica — CT-036 (Escopo de Dados por Perfil / `?pacienteId=`)

- **Executado por:** Marcleidson José Fernandes de Oliveira (M), em apoio à faixa de Severino Neto (S)
- **Ambiente:** Windows 11 · Docker `29.10.1` · Docker Compose `v5.8.1` · Node.js `v22.16.0` · `TZ=America/Sao_Paulo` · `medagenda/` intocada (commit `9ca0430` / revert `a92b7aa`)
- **Requisito violado:** Matriz de Permissões 2.1 (*Ver consultas: Paciente = As próprias*), RNF02 (Segurança e privacidade / LGPD) e Hipótese C.1 #11.

---

## Execução ao vivo pós-seed (`07/12/2026 22:31:54`, `Seed: 3 médicos, 10 pacientes, 197 consultas`)

### 1. Vazamento via `?pacienteId=` (Falhou — **DEF-032**)
- **Sessão autenticada:** `ana.souza@email.dev` (perfil `PACIENTE`)
- **Requisição:** `GET http://localhost:3000/api/consultas?pacienteId=6b175e09d6e75f72580f4b33` *(ID da ficha de `carlos.lima@email.dev`)*
- **Status obtido:** **HTTP `200`** — retornou **22 consultas** pertencentes a **Carlos Eduardo Lima**.
- **Exemplo real de registro retornado pela API (expondo nome, CPF, nascimento, telefone, convênio, alergias, médico e valor de terceiro):**
```json
{
  "_id": "6b175e09d6e75f72580f4b57",
  "paciente": {
    "_id": "6b175e09d6e75f72580f4b33",
    "nome": "Carlos Eduardo Lima",
    "cpf": "123.457.817-42",
    "dataNascimento": "1978-11-02T15:00:00.000Z",
    "telefone": "(83) 99901-1002",
    "convenio": "Particular",
    "alergias": ""
  },
  "medico": {
    "_id": "6b175e09d6e75f72580f4b25",
    "nome": "Dra. Helena Costa",
    "crm": "CRM/PB 10234",
    "especialidade": "Clínica Geral"
  },
  "inicio": "2026-10-13T11:30:00.000Z",
  "fim": "2026-10-13T12:00:00.000Z",
  "tipo": "PRIMEIRA",
  "status": "REALIZADA",
  "valor": 200,
  "convenio": "Particular"
}
```

### 2. Controles positivos de titularidade (Passaram)
- **Paciente abrindo detalhe de consulta de outro paciente por ID:** `GET /api/consultas/6b175e09d6e75f72580f4b57` com token de `ana.souza` → **HTTP `403`** (`{"erro":"Consulta de outro paciente ou médico"}`) ✔.
- **Médico abrindo detalhe de consulta de outro médico:** `GET /api/consultas/<consulta Dra. Helena>` com token de `ricardo.alves` → **HTTP `403`** (`{"erro":"Consulta de outro paciente ou médico"}`) ✔.

---

## Histórico de reprodução (3 rodadas independentes pós-seed)
1. **Rodada 1 (`07/12/2026 10:41:56`):** `GET /api/consultas?pacienteId=6b16b648e4403477877046e2` → HTTP `200` (25 consultas de Carlos Lima).
2. **Rodada 2 (`07/12/2026 18:45:56`):** `GET /api/consultas?pacienteId=6b1728ed793b435b1cb53dae` → HTTP `200` (25 consultas de Carlos Lima).
3. **Rodada 3 (`07/12/2026 22:31:54`):** `GET /api/consultas?pacienteId=6b175e09d6e75f72580f4b33` → HTTP `200` (22 consultas de Carlos Lima, payload acima).

## Conclusão
- **Situação do CT-036:** **Falhou** (defeito crítico de privacidade / LGPD — Risco R01 do Plano de Testes).
- **Frequência:** **3 de 3 tentativas (100% reproduzível)**.
- **Issue relacionada:** **`DEF-032`**.
