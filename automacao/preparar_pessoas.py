#!/usr/bin/env python3
"""Orquestra geradores existentes de Pessoas em ambiente privado; não publica."""
import argparse,datetime,json,os,subprocess,sys,tempfile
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
def main():
    p=argparse.ArgumentParser()
    for k in ["sipe-xlsx","sipe-json","setores","desligados","totais","publicado-anterior","saida","referencia","fonte-desligados"]:p.add_argument("--"+k,required=True)
    a=p.parse_args();ref=datetime.date.fromisoformat(a.referencia).isoformat()
    inputs=[outside(getattr(a,k)) for k in ["sipe_xlsx","sipe_json","setores","desligados","totais","publicado_anterior"]]
    if not all(x.is_file() for x in inputs):raise ValueError("Entrada privada ausente")
    out=outside(a.saida)
    if out.exists():raise ValueError("Diretório de saída já existe")
    out.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="pessoas-candidato-",dir=out.parent) as tmp:
        t=Path(tmp);q=t/"dados-pessoas.js";m=t/"movimentacao-dados.js"
        commands=[[sys.executable,str(ROOT/"pessoas/gerar_dados_pessoas.py"),str(inputs[0]),str(q),"--data-referencia",ref,"--totais",str(inputs[4]),"--desligados",str(inputs[3]),"--publicado-anterior",str(inputs[5])],[sys.executable,str(ROOT/"pessoas/gerar-movimentacao.py"),"--sipe",str(inputs[1]),"--setores",str(inputs[2]),"--desligados",str(inputs[3]),"--output",str(m),"--referencia",ref,"--fonte-desligados",a.fonte_desligados]]
        published_path = ROOT / "pessoas" / "dados-pessoas.js"
        if published_path.is_file():
            published = read_js(published_path, "PESSOAS_DADOS")
            if published["meta"]["referencia"] == ref:
                commands[0].extend(["--mesma-referencia", str(published_path)])
        for i,cmd in enumerate(commands):
            r=subprocess.run(cmd,cwd=t,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            if r.returncode:raise RuntimeError("Gerador "+str(i+1)+" falhou; revisar localmente em ambiente privado")
        report=verify(read_js(q,"PESSOAS_DADOS"),read_js(m,"PESSOAS_MOVIMENTACAO"),ref)
        out.mkdir(mode=0o700)
        for f in [q,m]: (out/f.name).write_bytes(f.read_bytes())
        (out/"relatorio.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("Candidato agregado gerado; revisão e aprovação obrigatórias.")
if __name__=="__main__":main()
