# Relatório de Análise — Testes de Carga e Stress com Apache JMeter (Capítulo 3 · Parte D)

- **Executor:** Marcleidson José Fernandes de Oliveira (M)
- **Data da execução:** `08/12/2026` (`15:53`–`16:14`, `TZ=America/Sao_Paulo`)
- **Sistema sob teste:** MedAgenda local via Docker Compose (`medagenda/` intocada, commit `9ca0430` / revert `a92b7aa`, seed limpo antes de cada execução: `3 médicos, 10 pacientes, 194 consultas`)

---

## 1. Ambiente de Execução (Seção 3.2 item 2)

| Componente | Especificação real |
|---|---|
| **Processador (CPU)** | AMD Ryzen 5 5600G with Radeon Graphics (6 núcleos / 12 threads) |
| **Memória RAM** | 32 GB (`31,9 GB` utilizáveis) |
| **Sistema Operacional** | Microsoft Windows 11 Pro (`10.0.26100`) |
| **Java** | OpenJDK `21.0.13.1` LTS (Eclipse Temurin, build `21.0.13.1+2-LTS`) |
| **Apache JMeter** | `5.6.3` (executado em modo non-GUI pelo PowerShell) |
| **Docker / Compose** | Docker `29.10.1` · Docker Compose `v5.8.1` |

---

## 2. Cenários Executados

| Teste | Arquivo | Usuários virtuais | Ramp-up | Duração | Pausa (think time) | Relatório HTML |
|---|---|---|---:|---:|---|---|
| **Carga (RNF03)** | `jmeter/carga.jmx` | `50` simultâneos | `60 s` | `5 min` (`300 s`) | `1 a 3 s` (`Uniform Random Timer`) | `jmeter/relatorios/carga/index.html` |
| **Stress (degraus)** | `jmeter/stress.jmx` | `50 → 100 → 200 → 400 → 600 → 800` + recuperação `50` | `20 s`/degrau | `15 min` (`900 s`) | `1 a 3 s` (`Uniform Random Timer`) | `jmeter/relatorios/stress/index.html` |

---

## 3. Resultado do Teste de Carga (50 usuários · 5 min · `15:53:37`–`15:58:38`)

| Requisição | Usuários | Amostras | Média (ms) | p95 (ms) | Erros (%) | Vazão (req/s) | RNF03 |
|---|---:|---:|---:|---:|---:|---:|---|
| `01 Login` | 50 | 50 | 67,2 | 81,4 | 0,00% | 0,87 | — |
| `02 Painel inicial` | 50 | 1.356 | 9,1 | 14,0 | 0,00% | 4,58 | — |
| `03 Notificações não lidas` | 50 | 1.345 | 3,8 | 5,0 | 0,00% | 4,58 | — |
| `04 Médicos ativos` | 50 | 1.335 | 4,2 | 6,0 | 0,00% | 4,57 | — |
| **`05 Horários livres (RNF03)`** | **50** | **1.322** | **5,2** | **7,0** | **0,00%** | **4,56** | **Atende** |
| **`06 Agenda do dia (RNF03)`** | **50** | **1.313** | **5,1** | **8,0** | **0,00%** | **4,56** | **Atende** |
| **Total** | **50** | **6.721** | **6,0** | **10,0** | **0,00%** | **22,61** | **Atende** |

**Conclusão sobre o RNF03:** **ATENDIDO com ampla folga.** Com 50 usuários simultâneos durante 5 minutos, `05 Horários livres` registrou p95 de **`7,0 ms`** e `06 Agenda do dia` registrou p95 de **`8,0 ms`** (ambos muito abaixo do limite de `800 ms`), com **`0,00%` de erros** (limite `< 1%`).

---

## 4. Resultado do Teste de Stress (Degraus 50 → 800 + Recuperação · 15 min · `15:59:20`–`16:14:20`)

### 4.1 Tabela por degrau (extraída exatamente de `jmeter/resultados/stress.jtl`)

| Degrau | Usuários | Amostras | p95 Horários livres (ms) | p95 Agenda do dia (ms) | p95 Geral (ms) | p95 Login (ms) | Erros (%) | Vazão (req/s) | RNF03 (rotas 05/06) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 (`0–2 min`) | 50 | 2.747 | 6,3 | 7,0 | 10,0 | 100,1 | 0,00% | 22,9 | Atende |
| 2 (`2–4 min`) | 100 | 5.736 | 10,0 | 10,0 | 14,0 | 109,0 | 0,00% | 47,8 | Atende |
| 3 (`4–6 min`) | 200 | 11.407 | 14,0 | 13,0 | 23,0 | 189,2 | 0,00% | 95,1 | Atende |
| 4 (`6–8 min`) | 400 | 22.604 | 200,8 | 153,0 | 215,0 | 1.708,7 | 0,00% | 188,4 | Atende |
| 5 (`8–10 min`) | 600 | 32.604 | 244,0 | 203,6 | 275,0 | **9.200,2** | 0,00% | 271,7 | Atende *(Login > 5 s)* |
| 6 (`10–12 min`) | 800 | 36.977 | 730,8 | 664,0 | **949,2** | **16.187,1** | 0,00% | 308,1 | Limiar *(Geral > 800 ms; Login > 16 s)* |
| Recuperação (`12–15 min`) | 50 | 4.477 | **7,0** | **7,0** | **10,0** | — | **0,00%** | 24,2 | **Atende (recuperada)** |

### 4.2 Consolidado por requisição no Stress (`jmeter/relatorios/stress/statistics.json`)

| Requisição | Amostras | Média (ms) | p95 (ms) | Máx (ms) | Erros (%) | Vazão (req/s) |
|---|---:|---:|---:|---:|---:|---:|
| `01 Login` | 800 | 3.283,5 | **12.672,9** | 18.836,0 | 0,00% | 1,2 |
| `02 Painel inicial` | 23.469 | 283,2 | 766,0 | 19.489,0 | 0,00% | 26,2 |
| `03 Notificações não lidas` | 23.305 | 162,1 | 292,0 | 19.381,0 | 0,00% | 26,1 |
| `04 Médicos ativos` | 23.153 | 159,6 | 293,0 | 19.358,0 | 0,00% | 25,9 |
| `05 Horários livres (RNF03)` | 22.991 | 195,7 | 421,0 | 19.407,0 | 0,00% | 25,8 |
| `06 Agenda do dia (RNF03)` | 22.834 | 182,2 | 368,0 | 19.408,0 | 0,00% | 25,7 |
| **Total** | **116.552** | **218,0** | **685,0** | **19.489,0** | **0,00%** | **129,7** |

### 4.3 Monitoramento de recursos (`docker stats`) no pico e na recuperação

| Momento | `medagenda-api-1` (CPU % · RAM) | `medagenda-mongo-1` (CPU % · RAM) | `medagenda-web-1` (CPU % · RAM) |
|---|---|---|---|
| Min 8,5 (600 usuários) | `99,77%` · `193,4 MiB` (`1,21%`) | `69,42%` · `252,4 MiB` (`1,58%`) | `0,00%` · `11,16 MiB` |
| Min 10,5 (800 usuários — pico) | **`100,72%`** · `205,2 MiB` (`1,29%`) | `69,89%` · `256,1 MiB` (`1,61%`) | `0,00%` · `11,16 MiB` |
| Min 11,0 (800 usuários — pico máx.) | **`109,71%`** · `207,7 MiB` (`1,30%`) | `30,61%` · `107,4 MiB` (`0,67%`) | `0,00%` · `11,16 MiB` |
| Min 12,5 (Recuperação — 50 usuários) | **`11,81%`** · `83,52 MiB` (`0,52%`) | `3,92%` · `108,1 MiB` (`0,68%`) | `0,00%` · `11,16 MiB` |

---

## 5. Análise Final e Recomendações para a Equipe de Desenvolvimento

1. **Qual a capacidade da API?**  
   No ambiente testado (Ryzen 5 5600G, 32 GB RAM, Windows 11), a API atendeu ao RNF03 (`p95 < 800 ms` e erros `< 1%`) com **50 usuários** no teste de carga (`p95 = 7–8 ms`) e sustentou as duas rotas do RNF03 abaixo de `800 ms` até **800 usuários** (`p95 = 730,8 ms` em horários livres e `664,0 ms` em agenda do dia). Contudo, considerando o sistema completo (incluindo login e p95 geral), a **capacidade confortável é de 400 usuários simultâneos**: a partir de 600 usuários o login já ultrapassa 9 segundos e em 800 usuários o p95 geral chega a `949,2 ms`, com desaceleração clara da vazão (`271,7 → 308,1 req/s`, ganho de apenas `+13%` para `+33%` mais usuários — sinal de saturação).

2. **Qual o ponto de ruptura?**  
   Aplicando o critério de ruptura definido no plano (`erros > 5%` ou `p95 > 5 s`):
   - **Na rota `01 Login`:** a ruptura por latência ocorreu no degrau de **600 usuários (`p95 = 9,2 s`)**, chegando a **`16,2 s` em 800 usuários** (com picos de `19,4 s` nas requisições simultâneas).
   - **Por taxa de erros:** não houve erros HTTP (`0,00%` em 116.552 requisições) e nenhum contêiner caiu, pois os timeouts configurados (`30 s`) absorveram a fila de espera.

3. **A API se recuperou?**  
   **Sim, completamente e sem reiniciar nenhum contêiner.** Nos 3 minutos finais (`12–15 min`, voltando a `50` usuários), o p95 de `05 Horários livres` e `06 Agenda do dia` voltou instantaneamente para **`7,0 ms`** (idêntico ao teste de carga), com `0,00%` de erros, e a CPU de `medagenda-api-1` caiu de `109,7%` para `11,8%` (memória de `207,7 MiB` para `83,5 MiB`).

4. **Qual é o gargalo e por quê?**  
   O gargalo está claramente no **processamento de CPU da API Node.js (`medagenda-api-1`)**, e não em memória nem no MongoDB:
   - No `docker stats`, `medagenda-api-1` saturou **`100%–109,7%` de CPU** (1 núcleo inteiro travado no event loop single-thread do Node.js) usando apenas `1,30%` de RAM, enquanto `medagenda-mongo-1` ficou entre `30%` e `69%` de CPU.
   - A requisição que piora primeiro e mais drasticamente é **`01 Login`** (`p95 = 12,7 s` no consolidado; `16,2 s` em 800 usuários), seguida por **`02 Painel inicial`** (`p95 = 766 ms`). Isso ocorre porque o login usa **`bcryptjs.compare` em JavaScript puro** (operação intensiva de CPU executada na thread principal do Node.js): quando 200 usuários entram em 20 s, o `bcryptjs` bloqueia o event loop e enfileira todas as demais requisições GET (`Max = 19,4 s`).

5. **Que erros apareceram?**  
   **Nenhum erro HTTP (`0` falhas em `116.552` amostras — `100%` HTTP `200`).** O impacto do stress manifestou-se exclusivamente como **degradação severa de latência** (enfileiramento de até `19,5 s`), sem queda de serviço.

6. **O que sugerimos para a equipe de desenvolvimento melhorar o desempenho?**
   - **Substituir `bcryptjs` (JS puro) por `bcrypt` nativo (C++) ou `node:crypto.scrypt` assíncrono em *worker threads*:** elimina o bloqueio do event loop do Node.js durante picos de login, atacando diretamente o principal gargalo observado (`109%` CPU / `p95 = 16,2 s` no login).
   - **Executar a API em múltiplas instâncias (Node.js `cluster` / PM2 / réplicas no Docker atrás do Nginx):** permite distribuir as requisições por todos os núcleos da CPU (ex.: 6 núcleos) em vez de saturar um único núcleo.
   - **Criar índices compostos no MongoDB** (`{ medico: 1, inicio: 1, status: 1 }` e `{ paciente: 1, inicio: 1 }`) e **cache de curta duração (ex.: 30 s)** para `/api/medicos` e contadores de `/api/dashboard` (segunda rota mais pesada, `p95 = 766 ms`).
   - **Adicionar *rate limiting* no `/api/auth/login` e configurar `maxPoolSize` no Mongoose** para proteger o serviço contra rajadas extremas de autenticação.
