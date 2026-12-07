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
    def test_ressalva_total_geral_exige_valor_exato_e_preserva_totais(self):
        f = fixture()
        f["faturados"][-1][14] = 99.96
        f["ressalvaTotalPivo"] = {"centavos": 3, "justificativa": "Conferência da fonte"}
        with self.assertRaisesRegex(ValueError, "ressalva"):
            extract(f)
        f["ressalvaTotalPivo"]["centavos"] = 4
        dados, relatorio = build(extract(f))
        self.assertEqual(dados["resumo"]["faturamento"], 100)
        self.assertEqual(relatorio["ressalva_total_pivo"]["centavos"], 4)
        self.assertFalse(relatorio["publicacao_autorizada"])
        f["faturados"][-1][2] = 99.96
        with self.assertRaisesRegex(ValueError, "total mensal"):
            extract(f)

    def test_reproducao_nao_registra_revisao_apenas_por_grafia(self):
        f = fixture()
        for aba, coluna in (("base", 2), ("faturados", 1), ("visao", 1)):
            f[aba][0][coluna] = "H.M. Souza Aguiar"
        f["base"][0][3] = 123
        extrato = extract(f)
        anterior, _ = build(extract(f))
        anterior["registros"] = [dict(anterior["registros"][0], contrato="123.0", nf="1.0")]
        for row in (anterior["registros"][0], anterior["faturamentoDetalhado"][0]):
            row["unidade"] = "H.M. Souza Aguiar"
        _, relatorio = build(extrato, anterior)
        self.assertEqual(relatorio["revisoes_faturamento"], [])
        self.assertEqual(relatorio["movimentacao_estoque"], {"retirados": 0, "incluidos": 0})

if __name__=="__main__":unittest.main()
