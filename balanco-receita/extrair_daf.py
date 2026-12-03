#!/usr/bin/env python3
"""Transforma matrizes de valores autenticados do Sheets em extrato DAF.
Não autentica, não consulta rede, não publica.
"""
import argparse,json,re
from pathlib import Path
from gerar_candidato_daf import cents, money, build, MONTHS
ALIASES={
 "H. M. Miguel Couto":"Hospital Municipal Miguel Couto",
 "H.M. Miguel Couto":"Hospital Municipal Miguel Couto",
 "H.M. Lourenço Jorge":"Hospital Municipal Lourenço Jorge",
 "H.M. Lourenço Jorge e Maternidade Leila Diniz":"Hospital Municipal Lourenço Jorge e Maternidade Leila Diniz",
 "H.M. Salgado Filho":"Hospital Municipal Salgado Filho",
 "H.M. Souza Aguiar":"Hospital Municipal Souza Aguiar",
}
def unit(v):
    v=str(v).strip()
    return ALIASES.get(v,v)
def text(v):
    if v is None or str(v).strip()=="": raise ValueError("dimensão obrigatória ausente")
    return str(v).strip()
def identifier(v):
    if isinstance(v,(int,float)) and not isinstance(v,bool): return str(int(v)) if v==int(v) else str(v)
    return text(v)
def val(v): return money(cents(v))
def pivot(rows):
    service=None; totals=[]
    for row in rows:
        if not row or not any(v is not None and v!="" for v in row):continue
        if row[0]:
            service=text(row[0])
        if service and service.casefold()=="total geral":
            totals.append(row);continue
        if service and service.casefold().endswith(" total"):
            if len(row)>1 and row[1]:raise ValueError("subtotal com unidade")
            continue
        if len(row)<2 or not row[1] or not service:raise ValueError("linha de pivot sem dimensão")
        yield service,unit(row[1]),row
    if len(totals)!=1:raise ValueError("esperado um Total Geral")
def grand(rows):
    matches=[r for r in rows if r and str(r[0]).strip().casefold()=="total geral"]
    if len(matches)!=1:raise ValueError("Total Geral inválido")
    return matches[0]
def extract(raw):
    competence=raw["competencia"]
    if not re.fullmatch(r"2026-(0[1-9]|1[0-2])",competence):raise ValueError("competência inválida")
    month=int(competence[-2:])
    records=[]
    for r in raw["base"]:
        if not r or not any(v is not None and v!="" for v in r):continue
        if len(r)<15:raise ValueError("registro incompleto")
        records.append(dict(secretaria=text(r[0]),servico=text(r[1]),unidade=unit(text(r[2])),contrato=identifier(r[3]),ano=int(r[5]),mes=text(r[6]).lower(),nf=identifier(r[7]),bruto=val(r[8]),pago=val(r[12]),debito=val(r[13]),debitoBruto=val(r[14])))
    details=[]
    for service,u,r in pivot(raw["faturados"]):
        if len(r)<15:raise ValueError("linha faturada incompleta")
        for m,v in enumerate(r[2:14],1):
            if v is None or v=="":continue
            amount=val(v)
            if m>month and amount!=0:raise ValueError("faturamento futuro")
            if amount!=0:details.append(dict(servico=service,unidade=u,mes=m,valor=amount))
        if sum(cents(v) for v in r[2:14] if v is not None and v!="")!=cents(r[14]):raise ValueError("total por unidade divergente")
    overview=[]
    for service,u,r in pivot(raw["visao"]):
        if len(r)<6:raise ValueError("Visão Geral incompleta")
        overview.append(dict(servico=service,unidade=u,bruto=val(r[2]),retencoes=val(r[3]),pago=val(r[4]),aPagar=val(r[5])))
    g=grand(raw["visao"]);f=grand(raw["faturados"])
    if cents(g[2])!=cents(f[14]):raise ValueError("totais gerais divergentes")
    for m in range(1,month+1):
        if sum(cents(r["valor"]) for r in details if r["mes"]==m)!=cents(f[m+1]):raise ValueError("total mensal divergente")
    return dict(competencia=competence,fonte=raw["fonte"],pagamentosFonte=raw["pagamentosFonte"],registros=records,faturamentoDetalhado=details,visaoGeralDetalhada=overview,totaisOficiais=dict(faturamento=val(g[2]),retencoes=val(g[3]),pagos=val(g[4]),aPagar=val(g[5]),estoqueHistorico=val(raw["estoqueHistorico"])))
def main():
    p=argparse.ArgumentParser();p.add_argument("matrizes");p.add_argument("--saida",required=True);a=p.parse_args()
    out=Path(a.saida).resolve();root=Path(__file__).resolve().parents[1]
    if out==root or root in out.parents:raise ValueError("saída deve ficar fora do checkout")
    src=extract(json.loads(Path(a.matrizes).read_text(encoding="utf-8")))
    build(src)
    with out.open("x",encoding="utf-8") as f:json.dump(src,f,ensure_ascii=False,allow_nan=False)
if __name__=="__main__":main()
