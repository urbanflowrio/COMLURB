import unittest,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"balanco-receita"))
from extrair_daf import extract,unit
from gerar_candidato_daf import build
def fixture():
    return dict(competencia="2026-01",fonte="Teste sintético",pagamentosFonte="Teste sintético",estoqueHistorico=30,base=[["SME","APA","3ª CRE ","001/2020","2026",2026,"janeiro",1,100,0,0,0,60,30,30]],faturados=[["APA","3ª CRE",100]+[None]*11+[100],["APA Total",None,100]+[None]*11+[100],["Total Geral",None,100]+[None]*11+[100]],visao=[["APA","3ª CRE",100,10,60,30],["Total Geral",None,100,10,60,30]])
class TestExtract(unittest.TestCase):
    def test_valid(self):
        d,r=build(extract(fixture()));self.assertEqual(d["registros"][0]["unidade"],"3ª CRE");self.assertEqual(r["residual_centavos"],0)
    def test_alias(self):
        self.assertEqual(unit("H.M. Souza Aguiar"),"Hospital Municipal Souza Aguiar")
    def test_future(self):
        f=fixture();f["faturados"][0][3]=1
        with self.assertRaises(ValueError):extract(f)
    def test_total(self):
        f=fixture();f["faturados"][-1][14]=101
        with self.assertRaises(ValueError):extract(f)
if __name__=="__main__":unittest.main()
