#!/usr/bin/env python3
"""Concilia cubos candidatos com a exportação privada da planilha de fechamento."""

import argparse
from collections import Counter
import json
from pathlib import Path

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
            report[label] = {
                "competencia": competence,
                "meses_conciliados": month,
                "meses_congelados_conferidos": frozen_months,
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
