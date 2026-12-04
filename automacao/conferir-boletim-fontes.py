#!/usr/bin/env python3
"""Confere o Boletim de outubro de 2026 com exportações privadas de SARC e DTE."""

import argparse
import json
import math
from collections import defaultdict
from pathlib import Path
from unicodedata import combining, normalize

from openpyxl import load_workbook


def key(value):
    return "".join(
        char for char in normalize("NFD", str(value).strip().lower())
        if not combining(char)
    )


def number(value):
    return value if isinstance(value, (int, float)) and math.isfinite(value) else None


def equal(actual, expected):
    if number(actual) is not None and number(expected) is not None:
        return math.isclose(actual, expected, rel_tol=1e-10, abs_tol=1e-10)
    return actual == expected


def compare(items):
    result = {"verificacoes": 0, "divergencias": [], "pendencias": []}
    for label, field, actual, expected in items:
        if expected is None and actual is not None:
            result["pendencias"].append({"indicador": label, "campo": field, "motivo": "fonte sem valor"})
            continue
        result["verificacoes"] += 1
        if not equal(actual, expected):
            result["divergencias"].append({"indicador": label, "campo": field, "boletim": actual, "fonte": expected})
    return result


def sarc_rows(sheet):
    rows = iter(sheet.iter_rows(max_col=21, values_only=True))
    header = next(rows)
    if header[15:21] != ("Set", "Out", "Nov", "Dez", "Acumulado", "Meta"):
        raise ValueError("Colunas do SARC incompatíveis")
    index = defaultdict(list)
    for row in rows:
        if row[0] in (2025, 2026) and row[2] == "COMLURB" and row[3:5] == ("-", "-"):
            index[(int(row[0]), key(row[1]))].append(row)
    return index


def sarc_report(snapshot, index):
    checks, missing = [], []
    for item in snapshot["sarc"]:
        name = item["name"]
        if "ipr" in key(name).split() or "indice padrao de rocada" in key(name):
            continue
        rows = index[(2026, key(name))]
        if len(rows) != 1:
            missing.append({"indicador": name, "motivo": "sem correspondência inequívoca na COMLURB"})
            continue
        row = rows[0]
        for field, col in (("sep", 15), ("oct", 16), ("acc", 19), ("meta", 20)):
            checks.append((name, field, item.get(field), number(row[col])))
        if item.get("prior") is not None:
            prior = index[(2025, key(name))]
            checks.append((name, "prior", item["prior"], number(prior[0][16]) if len(prior) == 1 else None))
    result = compare(checks)
    result["pendencias"].extend(missing)
    return result


def ar_report(snapshot, sheet, index):
    rows = iter(sheet.iter_rows(max_col=15, values_only=True))
    header = next(rows)
    if (header[0], header[11], header[12], header[14]) != ("Código", "Meta_2026", "Atual", "Status"):
        raise ValueError("Colunas do AR incompatíveis")
    by_code = defaultdict(list)
    for row in rows:
        by_code[row[0]].append(row)
    checks, missing = [], []
    for item in snapshot["ar"]:
        code = item["code"]
        if len(by_code[code]) != 1:
            missing.append({"indicador": code, "motivo": "código ausente ou duplicado"})
            continue
        row = by_code[code][0]
        for field, col in (("target", 11), ("current", 12), ("status", 14)):
            checks.append((code, field, item.get(field), row[col]))
    result = compare(checks)
    result["pendencias"].extend(missing)
    prefix = "performance de atendimento de remocao de residuos - "
    regions = {
        label.removeprefix(prefix): rows[0]
        for (year, label), rows in index.items()
        if year == 2026 and label.startswith(prefix) and not label.endswith("subprefeituras")
        and len(rows) == 1 and all(number(rows[0][col]) is not None for col in (16, 19, 20))
    }
    if len(regions) == 12:
        missed = sorted(region for region, row in regions.items() if row[19] < row[20])
        binary = int(not missed)
        result["e06"] = {"regioes": 12, "atingiram": 12 - len(missed), "abaixo": missed, "resultado": binary}
        official = next(item["current"] for item in snapshot["ar"] if item["code"] == "E06")
        result["verificacoes"] += 1
        if official != binary:
            result["divergencias"].append({"indicador": "E06", "campo": "regra regional", "boletim": official, "fonte": binary})
    else:
        result["pendencias"].append({"indicador": "E06", "motivo": "cobertura regional diferente de 12"})
    return result


def dte_report(snapshot, sheet):
    rows = list(sheet.iter_rows(max_row=259, max_col=19, values_only=True))
    header = rows[2]
    if [(header[col].year, header[col].month) for col in (17, 18)] != [(2026, 9), (2026, 10)]:
        raise ValueError("Competências DTE incompatíveis")
    checks = []
    for item in snapshot["dte"]:
        row = rows[item["sourceRow"] - 1]
        for field, col in (("sep", 17), ("oct", 18), ("prior", 6)):
            if field == "prior" and "prior" not in item:
                continue
            value = number(row[col])
            if value is not None and item["unit"] == "%":
                value *= 100
            checks.append((item["name"], field, item.get(field), value))
    return compare(checks)


def inspect(snapshot_path, sarc_path, dte_path):
    raw = snapshot_path.read_text(encoding="utf-8").strip()
    prefix = "window.HUB_MONTHLY_SNAPSHOT="
    if not raw.startswith(prefix):
        raise ValueError("Formato de snapshot inválido")
    snapshot = json.JSONDecoder().raw_decode(raw.removeprefix(prefix))[0]
    if snapshot["competencia"] != "2026-10":
        raise ValueError("Mapeamento homologável somente para outubro de 2026")
    sarc = load_workbook(sarc_path, read_only=True, data_only=True)
    dte = load_workbook(dte_path, read_only=True, data_only=True)
    try:
        index = sarc_rows(sarc["geral"])
        return {
            "competencia": snapshot["competencia"],
            "sarc": sarc_report(snapshot, index),
            "ar": ar_report(snapshot, sarc["AR_2026"], index),
            "dte": dte_report(snapshot, dte["geral"]),
        }
    finally:
        sarc.close()
        dte.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("snapshot", "sarc", "dte"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    result = inspect(args.snapshot, args.sarc, args.dte)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    if any(result[name]["divergencias"] or result[name]["pendencias"] for name in ("sarc", "ar", "dte")):
        raise SystemExit(1)
