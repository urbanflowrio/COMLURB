#!/usr/bin/env python3
"""Concilia extrações privadas com o fechamento, sem gravar dados individuais."""

import argparse
import json
import unicodedata
from collections import Counter, defaultdict
from fractions import Fraction

from openpyxl import load_workbook


AP3 = {"ENGENHO NOVO", "RIACHUELO", "JACARE", "ROCHA", "SAMPAIO", "SAO FRANCISCO XAVIER"}


def norm(value):
    text = unicodedata.normalize("NFKD", str(value or "").strip().upper())
    return "".join(c for c in text if not unicodedata.combining(c))


def add(counts, key, a, b):
    counts[0][key] += int(a or 0)
    counts[1][key] += int(b or 0)


def original(sheet, channel):
    rows = iter(sheet.values)
    headers = {norm(h): i for i, h in enumerate(next(rows))}
    counts = [Counter(), Counter()]
    for row in rows:
        values = {h: row[i] for h, i in headers.items() if h}
        month, district, kind, subtype, area, office, branch = (
            norm(values[k]) for k in ("MES SOLICITACAO", "BAIRRO", "TIPO", "SUBTIPO", "AP", "GERENCIA", "DIRETORIA")
        )
        if not month or month == "DEZEMBRO" or not district:
            continue
        if channel == "Chamados" and subtype.startswith("OUV"):
            continue
        if channel == "Ouvidorias" and office == "PCO":
            continue
        if district in AP3 and area in ("NULO", ""):
            area = "AP3"
        if area not in {"AP1", "AP2", "AP3", "AP4", "AP5"}:
            raise ValueError("AP inválida na fonte depois da regra territorial")
        add(counts, (month, branch, office, district, area, kind, subtype), values["2025"], values["2026"])
    return counts


def frozen(sheet):
    counts = [Counter(), Counter()]
    for row in sheet.iter_rows(min_row=5, max_col=15, values_only=True):
        if row[13] != "Incluído":
            continue
        key = tuple(norm(row[i]) for i in (1, 2, 3, 4, 12, 6, 7))
        add(counts, key, row[8], row[9])
    return counts


def compare(source, closed):
    sizes = defaultdict(lambda: {"recortes": 0, "diferenca_2025": 0, "diferenca_2026": 0})
    for key in set().union(*source, *closed):
        a, b = (source[i][key] - closed[i][key] for i in range(2))
        if a or b:
            item = sizes[key[0]]
            item["recortes"] += 1
            item["diferenca_2025"] += a
            item["diferenca_2026"] += b
    return dict(sorted(sizes.items()))


def insights(source):
    totals = Counter()
    for year, counts in enumerate(source, 2025):
        for (month, _, _, district, area, kind, subtype), count in counts.items():
            if month != "NOVEMBRO":
                continue
            kind = "LIMPEZA" if kind == "LIMPEZA (DLU)" else kind
            for dim, name in (("municipio", "TOTAL"), ("tipo", kind), ("ap", area), ("bairro", district),
                              ("bairro_ap", (area, district))):
                totals[(year, dim, name)] += count
    def changes(dim):
        names = {key[2] for key in totals if key[1] == dim}
        return {name: totals[(2026, dim, name)] - totals[(2025, dim, name)] for name in sorted(names)}
    places = changes("bairro_ap")
    p = [Counter(), Counter()]
    for i, counts in enumerate(source):
        for (month, _, _, _, _, kind, _), count in counts.items():
            if kind == "PAPELEIRA":
                p[i][month] += count
    return {
        "novembro": [totals[(year, "municipio", "TOTAL")] for year in (2025, 2026)],
        "servicos": changes("tipo"),
        "papeleira_por_mes": {m: [p[0][m], p[1][m]] for m in sorted(set(p[0]) | set(p[1]))},
        "aps": changes("ap"),
        "lideres_ap": {area: sorted(((name, n) for (ap, name), n in places.items() if ap == area),
                                    key=lambda item: (-item[1], item[0]))[:3] for area in ("AP3", "AP5")},
    }


def by_service(sheet):
    result = defaultdict(Counter)
    for row in sheet.iter_rows(min_row=5, max_col=15, values_only=True):
        if row[13] == "Incluído":
            result[row[1]][(row[10], 2025)] += int(row[8])
            result[row[1]][(row[10], 2026)] += int(row[9])
    return result


def decomposition(book):
    calls = by_service(book["Fechado Chamados"])
    complaints = by_service(book["Fechado Ouvidorias"])
    report = {}
    for month, c in calls.items():
        o = complaints[month]
        services = {name for name, _ in set(c) | set(o)}
        c0_total = sum(c[name, 2025] for name in services)
        c1_total = sum(c[name, 2026] for name in services)
        effects = [Fraction(0) for _ in range(4)]
        for name in services:
            c0, c1 = (c[name, y] for y in (2025, 2026))
            o0, o1 = (o[name, y] for y in (2025, 2026))
            rate1 = Fraction(o1, c1) if c1 else 0
            rate0 = Fraction(o0, c0) if c0 else rate1
            expected = Fraction(c0 * c1_total, c0_total) if c0_total else 0
            for i, effect in enumerate(((expected - c0) * rate0, (c1 - expected) * rate0,
                                        c1 * (rate1 - rate0), (o1 if not c1 else 0) - (o0 if not c0 else 0))):
                effects[i] += effect
        report[month] = dict(zip(("demanda", "composicao", "taxa", "sem_chamados"),
                                  (round(float(value), 6) for value in effects)))
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("auditoria")
    parser.add_argument("chamados")
    parser.add_argument("ouvidorias")
    args = parser.parse_args()
    book = load_workbook(args.auditoria, data_only=True, read_only=True)
    report = {}
    try:
        for channel, file in (("Chamados", args.chamados), ("Ouvidorias", args.ouvidorias)):
            workbook = load_workbook(file, data_only=True, read_only=True)
            try:
                counts = original(workbook.active, channel)
                report[channel] = {"revisoes": compare(counts, frozen(book[f"Fechado {channel}"])),
                                   **insights(counts)}
            finally:
                workbook.close()
        report["decomposicao"] = decomposition(book)
    finally:
        book.close()
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if any("NOVEMBRO" in channel["revisoes"] for channel in (report["Chamados"], report["Ouvidorias"])):
        raise SystemExit("Novembro diverge da extração original")


if __name__ == "__main__":
    main()
