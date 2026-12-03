#!/usr/bin/env python3
"""Concilia cubos candidatos com a exportação privada da planilha de fechamento."""

import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
from unicodedata import combining, normalize

from openpyxl import load_workbook


CHANNELS = (
    ("Chamados", "chamados-1746", "chamados_cube.js", "CHAMADOS_CUBE", "OUV"),
    ("Ouvidorias", "ouvidoria", "ouvidoria_cube.js", "OUVIDORIA_CUBE", "PCO"),
)


def totals(sheet, label, last_month, excluded_status):
    header = next(sheet.iter_rows(min_row=4, max_row=4, values_only=True))
    month, status, previous, current = (
        header.index(name)
        for name in ("Nº do mês", "Tratamento do registro", f"{label} 2025", f"{label} 2026")
    )
    result = [[0, 0] for _ in range(last_month)]
    seen = set()
    excluded = 0
    for row in sheet.iter_rows(min_row=5, max_col=max(month, status, previous, current) + 1, values_only=True):
        if all(value is None for value in row):
            continue
        number = row[month]
        if not isinstance(number, (int, float)) or number != int(number) or not 1 <= number <= 12:
            raise ValueError(f"{sheet.title}: mês ausente ou inválido")
        if number > last_month:
            continue
        if row[status] == excluded_status:
            excluded += 1
            continue
        if row[status] != "Incluído":
            raise ValueError(f"{sheet.title}: tratamento desconhecido")
        seen.add(int(number))
        for index, column in enumerate((previous, current)):
            value = row[column]
            if not isinstance(value, (int, float)) or value < 0 or value != int(value):
                raise ValueError(f"{sheet.title}: contagem inválida")
            result[int(number) - 1][index] += int(value)
    if seen != set(range(1, last_month + 1)):
        raise ValueError(f"{sheet.title}: competências sem linhas operacionais")
    return result, excluded


MONTHS = "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split()
DIMENSIONS = {
    "ap": "Área de Planejamento no HUB",
    "gerencias": "Gerência",
    "bairros": "Bairro",
    "children": "Serviço no HUB",
}


def canonical_label(label):
    value = normalize("NFD", str(label or "").strip().upper())
    return "".join(char for char in value if not combining(char))


def verify_dimensions(sheet, periods, label, last_month):
    """Compara cada chave analítica, inclusive quando o total municipal coincide."""
    header = next(sheet.iter_rows(min_row=4, max_row=4, max_col=15, values_only=True))
    month, status, previous, current, service, subtype = (
        header.index(name) for name in (
            "Nº do mês", "Tratamento do registro", f"{label} 2025", f"{label} 2026",
            "Serviço no HUB", "Subtipo no HUB",
        )
    )
    columns = {key: header.index(name) for key, name in DIMENSIONS.items()}
    references = {
        key: {dim: defaultdict(lambda: [0, 0]) for dim in (*DIMENSIONS, "subtipos")}
        for key in periods
    }
    for row in sheet.iter_rows(min_row=5, max_col=15, values_only=True):
        if row[status] != "Incluído" or row[month] > last_month:
            continue
        number = int(row[month])
        keys = {key: canonical_label(row[column]) for key, column in columns.items()}
        keys["subtipos"] = (canonical_label(row[service]), canonical_label(row[subtype]))
        for period in ("acumulado", MONTHS[number - 1]):
            if period not in references:
                continue
            for dim, key in keys.items():
                sums = references[period][dim][key]
                sums[0] += int(row[previous])
                sums[1] += int(row[current])

    checks = 0
    for period, data in periods.items():
        if period != "acumulado" and period not in MONTHS[:last_month]:
            raise ValueError(f"{label}: período fora do fechamento")
        actual = {
            dim: [(canonical_label(row["nome"]), [row["v2025"], row["v2026"]]) for row in data["all"][dim]]
            for dim in DIMENSIONS
        }
        actual["subtipos"] = [
            ((canonical_label(service), canonical_label(subtype)), [row["total2025"], row["total2026"]])
            for service, subtypes in data["byTipoSubtipo"].items()
            for subtype, row in subtypes.items()
        ]
        for dim, rows in actual.items():
            nonzero = [(key, values) for key, values in rows if any(values)]
            observed = dict(nonzero)
            expected = {key: values for key, values in references[period][dim].items() if any(values)}
            if len(observed) != len(nonzero) or observed != expected:
                raise ValueError(f"{label}: recorte {dim} divergente em {period}")
            checks += 1
    return checks


def verify_frozen(frozen_sheet, data_sheet, last_month):
    """Detecta alterações de conteúdo mesmo quando o saldo municipal é zero."""
    def by_month(sheet):
        months = [Counter() for _ in range(last_month)]
        header = next(sheet.iter_rows(min_row=4, max_row=4, max_col=15, values_only=True))
        month_column = header.index("Nº do mês")
        for row in sheet.iter_rows(min_row=5, max_col=15, values_only=True):
            if all(value is None for value in row):
                continue
            number = row[month_column]
            if not isinstance(number, (int, float)) or number != int(number) or not 1 <= number <= 12:
                raise ValueError(f"{sheet.title}: mês ausente ou inválido")
            if number <= last_month:
                months[int(number) - 1][row] += 1
        return months

    frozen = by_month(frozen_sheet)
    data = by_month(data_sheet)
    for index, rows in enumerate(frozen):
        if index == last_month - 1 and not rows:
            continue
        if not rows or rows != data[index]:
            raise ValueError(f"{data_sheet.title}: conteúdo congelado divergente no mês {index + 1:02}")
    return sum(bool(rows) for rows in frozen)


def reconcile(source, root):
    workbook = load_workbook(source, read_only=True, data_only=True)
    try:
        report = {}
        for label, directory, filename, variable, excluded in CHANNELS:
            folder = root / directory
            cutoff = json.loads((folder / "data-cutoff.json").read_text(encoding="utf-8"))
            competence = cutoff["competencia_mais_recente"]
            year, month = map(int, competence.split("-"))
            if year != 2026 or not 1 <= month <= 12:
                raise ValueError("Competência fora do esquema 2025–2026 dos cubos")
            raw = (folder / filename).read_text(encoding="utf-8").strip()
            prefix = f"window.{variable}="
            if not raw.startswith(prefix):
                raise ValueError(f"{filename}: formato do cubo inválido")
            cube = json.loads(raw[len(prefix):].removesuffix(";"))
            series = cube["periods"]["acumulado"]["all"]["mensal"]
            data_sheet = workbook[f"Dados {label}"]
            frozen_months = verify_frozen(workbook[f"Fechado {label}"], data_sheet, month)
            expected, excluded_rows = totals(data_sheet, label, month, excluded)
            actual = [[item["v2025"], item["v2026"]] for item in series]
            if actual != expected:
                raise ValueError(f"{label}: série mensal do cubo diverge da saída operacional")
            checks = verify_dimensions(data_sheet, cube["periods"], label, month)
            report[label] = {
                "competencia": competence,
                "meses_conciliados": month,
                "meses_congelados_conferidos": frozen_months,
                "recortes_conferidos": checks,
                "linhas_excluidas_pelo_tratamento": excluded_rows,
            }
        if report["Chamados"]["competencia"] != report["Ouvidorias"]["competencia"]:
            raise ValueError("Competências divergentes entre canais")
        return report
    finally:
        workbook.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("exportacao", type=Path)
    parser.add_argument("candidato", type=Path)
    args = parser.parse_args()
    print(json.dumps(reconcile(args.exportacao, args.candidato), ensure_ascii=False, indent=2))
