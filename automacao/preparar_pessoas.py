#!/usr/bin/env python3
"""Orquestra geradores existentes de Pessoas em ambiente privado; não publica."""
import argparse,datetime,json,subprocess,sys,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def outside(p):
    p=Path(p).resolve()
    if p==ROOT or ROOT in p.parents:raise ValueError("Entradas privadas e saídas devem ficar fora do checkout")
    return p
def read_js(p,global_name):
    raw=p.read_text(encoding="utf-8")
    marker="window."+global_name+"="
    if marker not in raw:raise ValueError("Agregado inválido")
    return json.loads(raw.split(marker,1)[1].strip().removesuffix(";"))
def verify(a,b,ref):
    m=a["meta"];n=b["meta"]
    if m["referencia"]!=ref or n["referencia_sipe"]!=ref:raise ValueError("Referências divergentes")
    if m["status"]!="conferido":raise ValueError("Quadro não conferido")
    if m["conciliacao_desligados"]["desconsiderados_sipe"]!=n["conciliados_como_desligados"]:raise ValueError("Conciliação de desligados divergente")
    if m["regras"]["grupo_minimo"]<30 or m["regras"]["celula_minima"]<10 or n["minimo"]<10:raise ValueError("Limites de proteção inválidos")
    if datetime.date.fromisoformat(n["ultimo_desligamento"])>datetime.date.fromisoformat(ref):raise ValueError("Desligamento futuro")
    forbidden={"cpf","numfunc","registro","nome_pessoa","matricula","nascimento","endereco","dtnasc"}
    def scan(x):
        if isinstance(x,dict):
            if forbidden.intersection(k.casefold() for k in x):raise ValueError("Campo individual indevido")
            for v in x.values():scan(v)
        elif isinstance(x,list):
            for v in x:scan(v)
    scan(a);scan(b)
    return {"referencia":ref,"quadro":a["arvore"]["COMLURB"]["n"],"desconsiderados_sipe":n["conciliados_como_desligados"],"publicacao_autorizada":False}
def sipe_movimentacao(path, output):
    from openpyxl import load_workbook
    from openpyxl.utils.datetime import to_excel

    with path.open("rb") as source:
        book = load_workbook(source, read_only=True, data_only=True)
        try:
            rows = book.worksheets[0].iter_rows(max_col=37, values_only=True)
            header = next(rows)
            if (header[0], header[1], header[3], header[36]) != ("id", "Registro", "Lotação", "dtexerc"):
                raise ValueError("Colunas da SIPE incompatíveis com a movimentação")
            ids, setores, datas = [], [], []
            for row in rows:
                if not any(value is not None for value in row):
                    continue
                if any(row[i] is None for i in (1, 3, 36)):
                    raise ValueError("Campo obrigatório da movimentação ausente na SIPE")
                date = row[36]
                if isinstance(date, (datetime.date, datetime.datetime)):
                    date = to_excel(date)
                elif isinstance(date, str):
                    date = to_excel(datetime.date.fromisoformat(date[:10]))
                elif book.epoch.year == 1904:
                    date += 1462
                ids.append([row[0], row[1]])
                setores.append([row[3]])
                datas.append([date])
        finally:
            book.close()
    end = len(ids) + 1
    output.write_text(json.dumps({f"A2:B{end}": ids, f"D2:D{end}": setores,
                                  f"AK2:AK{end}": datas}, allow_nan=False), encoding="utf-8")
    return output

def setores_movimentacao(path, output):
    if path.suffix.lower() != ".xlsx":
        return path
    from openpyxl import load_workbook

    book = load_workbook(path, read_only=True, data_only=True)
    try:
        rows = book["Setores"].iter_rows(max_col=4, values_only=True)
        if next(rows) != ("Sigla", "Nome do setor", "Diretoria", "Superintendência / coord."):
            raise ValueError("Colunas do cadastro de setores incompatíveis")
        entries = [row for row in rows if row[0]]
        if not entries or len({row[0] for row in entries}) != len(entries):
            raise ValueError("Cadastro de setores vazio ou com siglas duplicadas")
    finally:
        book.close()
    output.write_text(json.dumps(entries, ensure_ascii=False), encoding="utf-8")
    return output

def main():
    p=argparse.ArgumentParser()
    for k in ["sipe-xlsx","setores","desligados","totais","publicado-anterior","saida","referencia","fonte-desligados"]:p.add_argument("--"+k,required=True)
    p.add_argument("--sipe-json", help="JSON legado; se omitido, usa a própria exportação XLSX")
    a=p.parse_args();ref=datetime.date.fromisoformat(a.referencia).isoformat()
    sipe, setores, desligados, totais, anterior = (
        outside(getattr(a, k)) for k in ("sipe_xlsx", "setores", "desligados", "totais", "publicado_anterior")
    )
    sipe_json = outside(a.sipe_json) if a.sipe_json else None
    inputs = [sipe, setores, desligados, totais, anterior] + ([sipe_json] if sipe_json else [])
    if not all(x.is_file() for x in inputs):raise ValueError("Entrada privada ausente")
    out=outside(a.saida)
    if out.exists():raise ValueError("Diretório de saída já existe")
    out.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="pessoas-candidato-",dir=out.parent) as tmp:
        t=Path(tmp);q=t/"dados-pessoas.js";m=t/"movimentacao-dados.js"
        movimento_sipe = sipe_json or sipe_movimentacao(sipe, t / "sipe.json")
        movimento_setores = setores_movimentacao(setores, t / "setores.json")
        commands = [
            [sys.executable, str(ROOT / "pessoas/gerar_dados_pessoas.py"), str(sipe), str(q),
             "--data-referencia", ref, "--totais", str(totais), "--desligados", str(desligados),
             "--publicado-anterior", str(anterior)],
            [sys.executable, str(ROOT / "pessoas/gerar-movimentacao.py"), "--sipe", str(movimento_sipe),
             "--setores", str(movimento_setores), "--desligados", str(desligados), "--output", str(m),
             "--referencia", ref, "--fonte-desligados", a.fonte_desligados],
        ]
        published_path = ROOT / "pessoas" / "dados-pessoas.js"
        if published_path.is_file():
            published = read_js(published_path, "PESSOAS_DADOS")
            if published["meta"]["referencia"] == ref:
                commands[0].extend(["--mesma-referencia", str(published_path)])
        for i,cmd in enumerate(commands):
            r=subprocess.run(cmd,cwd=t,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            if r.returncode:raise RuntimeError("Gerador "+str(i+1)+" falhou; revisar localmente em ambiente privado")
        report=verify(read_js(q,"PESSOAS_DADOS"),read_js(m,"PESSOAS_MOVIMENTACAO"),ref)
        staging = t / "candidato"
        staging.mkdir(mode=0o700)
        for file in (q, m):
            file.rename(staging / file.name)
        (staging / "relatorio.json").write_text(
            json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        staging.rename(out)
    print("Candidato agregado gerado; revisão e aprovação obrigatórias.")
if __name__=="__main__":main()
