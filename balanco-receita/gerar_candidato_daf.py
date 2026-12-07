#!/usr/bin/env python3
"""Prepara candidato DAF de extrato normalizado. Nunca publica."""
import argparse, json, re
from collections import defaultdict, Counter
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from validar_daf import check, read
MONTHS="janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split()
SHORT="jan fev mar abr mai jun jul ago set out nov dez".split()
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

def text(value):
    if value is None or not str(value).strip():
        raise ValueError("dimensão obrigatória ausente")
    return str(value).strip()

def identifier(value):
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return str(int(value)) if value == int(value) else str(value)
    return text(value)

def historical_identifier(value):
    normalized = identifier(value)
    return re.sub(r"^(\d+)\.0+$", r"\1", normalized)

def cents(v):
    if isinstance(v,bool) or v is None: raise ValueError("valor monetário ausente")
    d=Decimal(str(v))
    if not d.is_finite(): raise ValueError("valor não finito")
    return int((d*100).quantize(Decimal("1"),rounding=ROUND_HALF_UP))
def money(v): return v/100
def key(r): return (r["servico"].strip(),r["unidade"].strip())
def total(rows,field): return sum(cents(r[field]) for r in rows)
def build(src,previous=None):
    match=re.fullmatch(r"(\d{4})-(0[1-9]|1[0-2])",src["competencia"])
    if not match: raise ValueError("competência inválida")
    year,month=map(int,match.groups())
    if year!=2026: raise ValueError("painel vigente configurado para 2026; migração necessária")
    for field in ("fonte","pagamentosFonte"):
        if not isinstance(src[field],str) or not src[field].strip(): raise ValueError("origem obrigatória")
    records=src["registros"]; details=src["faturamentoDetalhado"]; overview=src["visaoGeralDetalhada"]
    if not all(isinstance(x,list) and x for x in (records,details,overview)): raise ValueError("extrato incompleto")
    bills=defaultdict(int); monthly=defaultdict(int); seen=set()
    for r in details:
        m=r["mes"]; k=key(r)
        if type(m)!=int or not 1<=m<=month or not all(k) or any(x.casefold() in ("total","total geral") for x in k): raise ValueError("faturamento: competência/dimensão inválida")
        if (k,m) in seen: raise ValueError("faturamento: chave repetida")
        seen.add((k,m)); v=cents(r["valor"])
        if v<0: raise ValueError("faturamento negativo")
        bills[k]+=v;monthly[m]+=v
    if set(monthly)!=set(range(1,month+1)): raise ValueError("mês fechado ausente no detalhe")
    payments=[]; keys=set(); rounding=[]
    for r in overview:
        k=key(r)
        if k in keys or k not in bills: raise ValueError("Visão Geral: chave repetida ou não conciliada")
        keys.add(k);delta=cents(r["bruto"])-bills[k]
        if abs(delta)>2: raise ValueError("Visão Geral: bruto por posição divergente")
        if delta: rounding.append(dict(servico=k[0],unidade=k[1],diferenca_centavos=delta))
        payments.append(dict(servico=k[0],unidade=k[1],bruto=money(cents(r["bruto"])),pago=money(cents(r["pago"]))))
    if keys!=set(bills): raise ValueError("cobertura incompleta da Visão Geral")
    summary={k:money(cents(src["totaisOficiais"][k])) for k in ("faturamento","retencoes","pagos","aPagar")}
    for k,f in (("faturamento","bruto"),("retencoes","retencoes"),("pagos","pago"),("aPagar","aPagar")):
        if total(overview,f)!=cents(summary[k]): raise ValueError("Visão Geral: total oficial divergente "+k)
    if sum(monthly.values())!=cents(summary["faturamento"]): raise ValueError("faturamento total divergente")
    if total([r for r in records if int(r["ano"])==year],"debito")!=cents(summary["aPagar"]): raise ValueError("débito do exercício divergente")
    if total(records,"debito")!=cents(src["totaisOficiais"]["estoqueHistorico"]): raise ValueError("estoque histórico divergente")
    for r in records:
        for f in ("bruto","pago","debito","debitoBruto"): cents(r[f])
        y=int(r["ano"]); m=MONTHS.index(r["mes"].lower())+1
        if y>year or (y==year and m>month): raise ValueError("débito com competência futura")
    residual=cents(summary["faturamento"])-cents(summary["retencoes"])-cents(summary["pagos"])-cents(summary["aPagar"])
    warnings=[]
    ressalva_pivo = src.get("ressalvaTotalPivo")
    if ressalva_pivo:
        warnings.append("Total geral da aba de faturamento difere da Visão Geral; revisar ressalva do pivô.")
    if residual: warnings.append("Diferença contábil de R$ %.2f; requer decisão registrada."%money(residual))
    if rounding: warnings.append("Diferenças centesimais por posição requerem revisão.")
    data=dict(corte=MONTHS[month-1]+"/"+str(year),registros=records,faturamentoMensal=[dict(mes=SHORT[m-1],valor=money(monthly[m])) for m in sorted(monthly)],resumo=summary,fonte=src["fonte"],faturamentoDetalhado=details,pagamentosAcumulados=payments,pagamentosFonte=src["pagamentosFonte"])
    report=check(data)
    if not report["aprovado"]: raise ValueError("Validador independente: "+"; ".join(report["erros"]))
    changes=[]
    if previous:
        oldname,oldyear=previous["corte"].split("/")
        if int(oldyear)!=year: raise ValueError("comparação entre exercícios requer migração")
        oldmonth=MONTHS.index(oldname)+1
        if month<oldmonth: raise ValueError("retrocesso de competência")
        def series(data):
            result = {}
            for row in data["faturamentoDetalhado"]:
                position = (row["servico"].strip(), unit(row["unidade"])), row["mes"]
                if position in result:
                    raise ValueError("Chave histórica ambígua após normalizar a unidade")
                result[position] = cents(row["valor"])
            return result
        a,b=series(previous),series(data)
        changes=[dict(servico=k[0][0],unidade=k[0][1],mes=k[1],anterior_centavos=a.get(k),candidato_centavos=b.get(k)) for k in sorted(set(a)|set(b)) if k[1]<=oldmonth and a.get(k)!=b.get(k)]
        if changes: warnings.append("Revisões de faturamento fechado exigem aprovação.")
        def signature(row):
            return (
                row["secretaria"].strip(), row["servico"].strip(), unit(row["unidade"]),
                historical_identifier(row["contrato"]), int(row["ano"]), row["mes"].lower(),
                historical_identifier(row["nf"]),
                *(cents(row[field]) for field in ("bruto", "pago", "debito", "debitoBruto")),
            )
        old,new=Counter(map(signature,previous["registros"])),Counter(map(signature,records))
        movement={"retirados":sum((old-new).values()),"incluidos":sum((new-old).values())}
    else: movement=None;warnings.append("Comparação histórica não realizada.")
    report.update(residual_centavos=residual,alertas=warnings,revisoes_faturamento=changes,diferencas_posicao=rounding,movimentacao_estoque=movement,publicacao_autorizada=False)
    if ressalva_pivo:
        report["ressalva_total_pivo"] = ressalva_pivo
    return data,report
def main():
    p=argparse.ArgumentParser();p.add_argument("extrato");p.add_argument("--anterior",required=True);p.add_argument("--saida",required=True);a=p.parse_args()
    out=Path(a.saida).resolve();repo=Path(__file__).resolve().parents[1]
    if out==repo or repo in out.parents: raise ValueError("saída deve ficar fora do checkout")
    data,report=build(json.loads(Path(a.extrato).read_text(encoding="utf-8")),read(a.anterior))
    out.mkdir(parents=True,exist_ok=False)
    (out/"data.js").write_text("window.DAF_DATA="+json.dumps(data,ensure_ascii=False,allow_nan=False,separators=(",",":"))+";\n",encoding="utf-8")
    (out/"relatorio.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("Candidato gerado; publicação depende de revisão.")
if __name__=="__main__": main()
