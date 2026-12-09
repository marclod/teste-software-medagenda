import csv
import datetime
import json
import math
import os
import re
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JTL_PATH = os.path.join(ROOT, "jmeter", "resultados", "stress.jtl")
STATS_JSON_PATH = os.path.join(ROOT, "jmeter", "relatorios", "stress", "statistics.json")
DOCKER_LOG_PATH = os.path.join(ROOT, "jmeter", "resultados", "docker-stats-stress.txt")


def percentile(values, pct):
    if not values:
        return None
    s = sorted(values)
    k = (len(s) - 1) * (pct / 100.0)
    f = math.floor(k)
    c = math.ceil(k)
    if f == c:
        return float(s[int(k)])
    return s[f] + (s[c] - s[f]) * (k - f)


def fmt_num(val, dec=1):
    if val is None:
        return "sem novos logins"
    s = f"{val:,.{dec}f}"
    return s.replace(",", "X").replace(".", ",").replace("X", ".")


def fmt_int(val):
    return f"{val:,}".replace(",", ".")


def parse_jtl():
    rows = []
    with open(JTL_PATH, "r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for r in reader:
            rows.append(
                {
                    "ts": int(r["timeStamp"]),
                    "elapsed": int(r["elapsed"]),
                    "label": r["label"],
                    "code": r["responseCode"],
                    "msg": r["responseMessage"],
                    "success": r["success"].lower() == "true",
                }
            )
    return rows


def parse_docker_stats():
    snapshots = []
    current_dt = None
    current_data = {}
    with open(DOCKER_LOG_PATH, "r", encoding="utf-8") as f:
        for raw in f:
            line = raw.strip()
            m = re.match(r"^\[(\d{2}/\d{2}/\d{4} \d{2}:\d{2}:\d{2})\]$", line)
            if m:
                if current_dt and current_data:
                    snapshots.append((current_dt, current_data))
                current_dt = datetime.datetime.strptime(m.group(1), "%d/%m/%Y %H:%M:%S")
                current_data = {}
                continue
            if not line or line.startswith("CONTAINER ID") or line.startswith("==="):
                continue
            parts = re.split(r"\s{2,}", line)
            if len(parts) >= 5:
                name = parts[1]
                cpu = parts[2]
                mem_usage = parts[3].split("/")[0].strip()
                mem_pct = parts[4]
                current_data[name] = (cpu, mem_usage, mem_pct)
    if current_dt and current_data:
        snapshots.append((current_dt, current_data))
    return snapshots


def main():
    rows = parse_jtl()
    first_ts = min(r["ts"] for r in rows)
    last_ts = max(r["ts"] for r in rows)
    start_dt = datetime.datetime.fromtimestamp(first_ts / 1000.0)
    end_dt = datetime.datetime.fromtimestamp(last_ts / 1000.0)

    buckets = [
        ("1 (0 a 2 min)", 0, 2, 50, 120),
        ("2 (2 a 4 min)", 2, 4, 100, 120),
        ("3 (4 a 6 min)", 4, 6, 200, 120),
        ("4 (6 a 8 min)", 6, 8, 400, 120),
        ("5 (8 a 10 min)", 8, 10, 600, 120),
        ("6 (10 a 12 min)", 10, 12, 800, 120),
        ("Recuperacao (12 a 15 min)", 12, 15.5, 50, 180),
    ]

    grouped = {b[0]: [] for b in buckets}
    errors_by_req = defaultdict(int)
    for r in rows:
        rel_min = (r["ts"] - first_ts) / 60000.0
        for name, lo, hi, _, _ in buckets:
            if lo <= rel_min < hi:
                grouped[name].append(r)
                break
        if not r["success"]:
            errors_by_req[(r["label"], r["code"], r["msg"])] += 1

    degrau_rows = []
    for name, lo, hi, users, dur_s in buckets:
        items = grouped[name]
        total = len(items)
        errs = sum(1 for x in items if not x["success"])
        err_pct = (errs / total * 100.0) if total else 0.0
        p95_all = percentile([x["elapsed"] for x in items], 95)
        p95_hor = percentile([x["elapsed"] for x in items if x["label"] == "05 Horários livres (RNF03)"], 95)
        p95_ag = percentile([x["elapsed"] for x in items if x["label"] == "06 Agenda do dia (RNF03)"], 95)
        p95_log = percentile([x["elapsed"] for x in items if x["label"] == "01 Login"], 95)
        if items:
            span_s = max((max(x["ts"] for x in items) - min(x["ts"] for x in items)) / 1000.0, 1.0)
            tput = total / span_s
        else:
            tput = 0.0
        degrau_rows.append(
            {
                "degrau": name,
                "users": users,
                "samples": total,
                "p95_hor": p95_hor,
                "p95_ag": p95_ag,
                "p95_all": p95_all,
                "p95_log": p95_log,
                "err_pct": err_pct,
                "tput": tput,
            }
        )

    with open(STATS_JSON_PATH, "r", encoding="utf-8") as f:
        stats_json = json.load(f)

    snapshots = parse_docker_stats()
    targets_min = [
        ("Minuto 8,5 (600 usuarios)", 8.5),
        ("Minuto 10,5 (800 usuarios)", 10.5),
        ("Minuto 11,0 (pico em 800 usuarios)", 11.0),
        ("Minuto 12,5 (recuperacao em 50 usuarios)", 12.5),
    ]
    docker_rows = []
    for label, target_m in targets_min:
        target_dt = start_dt + datetime.timedelta(minutes=target_m)
        best_dt, best_data = min(snapshots, key=lambda s: abs((s[0] - target_dt).total_seconds()))
        rel_m = (best_dt - start_dt).total_seconds() / 60.0
        docker_rows.append((label, best_dt, rel_m, best_data))

    # Also find absolute peak CPU for api in docker_stats
    peak_api = max(
        snapshots,
        key=lambda s: float(s[1].get("medagenda-api-1", ("0%", "", ""))[0].replace("%", "")),
    )

    date_slug = start_dt.strftime("%Y-%m-%d")
    out_md = os.path.join(ROOT, "jmeter", "resultados", f"resumo-stress-{date_slug}.md")

    lines = []
    lines.append(f"# Resumo da execucao de stress ({start_dt.strftime('%d/%m/%Y')})")
    lines.append("")
    lines.append(f"- Inicio do stress (primeiro timeStamp): {start_dt.strftime('%d/%m/%Y %H:%M:%S')}")
    lines.append(f"- Fim do stress (ultimo timeStamp): {end_dt.strftime('%d/%m/%Y %H:%M:%S')}")
    lines.append(f"- Total de amostras: {fmt_int(len(rows))}")
    total_errs = sum(errors_by_req.values())
    lines.append(f"- Total de erros: {fmt_int(total_errs)} ({fmt_num(total_errs / len(rows) * 100.0, 2)}%)")
    lines.append("")
    lines.append("## 1. Resultado por degrau")
    lines.append("")
    lines.append("| Degrau | Usuarios | Amostras | p95 Horarios livres (ms) | p95 Agenda do dia (ms) | p95 Geral (ms) | p95 Login (ms) | Erros (%) | Vazao (req/s) |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for d in degrau_rows:
        lines.append(
            f"| {d['degrau']} | {d['users']} | {fmt_int(d['samples'])} | "
            f"{fmt_num(d['p95_hor'])} | {fmt_num(d['p95_ag'])} | {fmt_num(d['p95_all'])} | "
            f"{fmt_num(d['p95_log'])} | {fmt_num(d['err_pct'], 2)}% | {fmt_num(d['tput'])} |"
        )

    lines.append("")
    lines.append("## 2. Consolidado por requisicao (statistics.json)")
    lines.append("")
    lines.append("| Requisicao | Amostras | Media (ms) | p95 (ms) | Maximo (ms) | Erros (%) | Vazao (req/s) |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    order = [
        "01 Login",
        "02 Painel inicial",
        "03 Notificações não lidas",
        "04 Médicos ativos",
        "05 Horários livres (RNF03)",
        "06 Agenda do dia (RNF03)",
        "Total",
    ]
    for key in order:
        if key in stats_json:
            st = stats_json[key]
            lines.append(
                f"| {key} | {fmt_int(st['sampleCount'])} | {fmt_num(st['meanResTime'])} | "
                f"{fmt_num(st['pct2ResTime'])} | {fmt_num(st['maxResTime'])} | "
                f"{fmt_num(st['errorPct'], 2)}% | {fmt_num(st['throughput'])} |"
            )

    lines.append("")
    lines.append("## 3. Erros registrados")
    lines.append("")
    if not errors_by_req:
        lines.append("Nenhum erro HTTP foi registrado durante o teste.")
    else:
        for (lbl, code, msg), cnt in sorted(errors_by_req.items()):
            lines.append(f"- {lbl}: {cnt} erros (HTTP {code} {msg})")

    lines.append("")
    lines.append("## 4. Uso de recursos no Docker (docker stats)")
    lines.append("")
    lines.append("| Momento | Hora real | Minuto | medagenda-api-1 (CPU e RAM) | medagenda-mongo-1 (CPU e RAM) | medagenda-web-1 (CPU e RAM) |")
    lines.append("|---|---|---:|---|---|---|")

    def fmt_c(data, name):
        if name not in data:
            return "n/d"
        cpu, mem, mpct = data[name]
        return f"{cpu.replace('.', ',')} e {mem.replace('.', ',')} ({mpct.replace('.', ',')})"

    for label, dt, rel_m, data in docker_rows:
        lines.append(
            f"| {label} | {dt.strftime('%H:%M:%S')} | {fmt_num(rel_m)} | "
            f"{fmt_c(data, 'medagenda-api-1')} | {fmt_c(data, 'medagenda-mongo-1')} | {fmt_c(data, 'medagenda-web-1')} |"
        )

    peak_rel = (peak_api[0] - start_dt).total_seconds() / 60.0
    lines.append("")
    lines.append(
        f"Pico absoluto de CPU na API: {peak_api[0].strftime('%H:%M:%S')} "
        f"(minuto {fmt_num(peak_rel)}), com {fmt_c(peak_api[1], 'medagenda-api-1')} "
        f"e mongo em {fmt_c(peak_api[1], 'medagenda-mongo-1')}."
    )

    content = "\n".join(lines) + "\n"
    with open(out_md, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    print(content)
    print("Salvo em:", out_md)


if __name__ == "__main__":
    main()
