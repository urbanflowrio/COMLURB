import unittest,sys,copy
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"automacao"))
from preparar_pessoas import verify,read_js,ROOT,outside
class TestPessoas(unittest.TestCase):
    def test_published(self):
        a=read_js(ROOT/"pessoas/dados-pessoas.js","PESSOAS_DADOS")
        b=read_js(ROOT/"pessoas/movimentacao-dados.js","PESSOAS_MOVIMENTACAO")
        ref=a["meta"]["referencia"]
        self.assertFalse(verify(a,b,ref)["publicacao_autorizada"])
        c=copy.deepcopy(b);c["meta"]["conciliados_como_desligados"]+=1
        with self.assertRaises(ValueError):verify(a,c,ref)
        c=copy.deepcopy(b);c["cpf"]="teste"
        with self.assertRaises(ValueError):verify(a,c,ref)
        with self.assertRaises(ValueError):verify(a,b,"2000-01-01")
    def test_checkout(self):
        with self.assertRaises(ValueError):outside(ROOT/"privado.xlsx")
if __name__=="__main__":unittest.main()
