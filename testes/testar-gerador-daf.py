import unittest, sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"balanco-receita"))
from gerar_candidato_daf import build
def fixture():
    return dict(competencia="2026-01",fonte="Teste sintético",pagamentosFonte="Teste sintético",registros=[dict(secretaria="SME",servico="APA",unidade="A",contrato="1",ano=2026,mes="janeiro",nf="1",bruto=100,pago=60,debito=30,debitoBruto=30)],faturamentoDetalhado=[dict(servico="APA",unidade="A",mes=1,valor=100)],visaoGeralDetalhada=[dict(servico="APA",unidade="A",bruto=100,pago=60,retencoes=10,aPagar=30)],totaisOficiais=dict(faturamento=100,retencoes=10,pagos=60,aPagar=30,estoqueHistorico=30))
class TestDAF(unittest.TestCase):
    def test_valid(self):
        d,r=build(fixture());self.assertEqual(d["faturamentoMensal"],[dict(mes="jan",valor=100)]);self.assertFalse(r["publicacao_autorizada"])
    def test_total(self):
        f=fixture();f["totaisOficiais"]["pagos"]=61
        with self.assertRaises(ValueError):build(f)
    def test_duplicate(self):
        f=fixture();f["visaoGeralDetalhada"]*=2
        with self.assertRaises(ValueError):build(f)
    def test_missing(self):
        f=fixture();f["competencia"]="2026-02"
        with self.assertRaises(ValueError):build(f)
    def test_history(self):
        old,_=build(fixture());f=fixture();f["faturamentoDetalhado"][0]["valor"]=101;f["visaoGeralDetalhada"][0]["bruto"]=101;f["totaisOficiais"]["faturamento"]=101
        d,r=build(f,old);self.assertEqual(len(r["revisoes_faturamento"]),1);self.assertEqual(r["residual_centavos"],100)
if __name__=="__main__":unittest.main()
