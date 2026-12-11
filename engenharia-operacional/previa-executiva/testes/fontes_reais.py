"""Abre a prévia sem interceptar nada: lê as planilhas publicadas e consulta INMET e Open-Meteo de verdade.
Uso: python3 fontes_reais.py URL [URL ...]   (resultado em PREVIA_SAIDA/fontes_reais.json)"""
import asyncio, json, os, shutil, sys
from pathlib import Path
from playwright.async_api import async_playwright
SAIDA = Path(os.environ.get('PREVIA_SAIDA', Path(__file__).resolve().parent / 'resultados'))
CHROME = shutil.which('google-chrome')
JS = """() => { const M = window.ENG_MODELO || {}; const I = window.ENG_IND || {}; const ult = id => { for (const f of Object.values(I)) for (const x of f.inds) if (x.id === id) return x._a.ult == null ? null : M.months[x._a.ult]; return null; };
  const t = id => document.getElementById(id)?.textContent.replace(/\\s+/g, ' ').trim();
  return { estado: document.body.dataset.estado, fontes: M.fontes, meses: M.months && [M.months[0], M.months[M.months.length - 1]],
    competencia: { estacoes: ult('etr'), seletiva_total: ult('selvol'), seletiva_frota: ult('selutil'), frota_propria: ult('propria'), equipamentos: ult('corte') },
    cobertura: M.cobertura && Object.fromEntries(Object.entries(M.cobertura).map(([s, o]) => [s, Object.entries(o).filter(([, c]) => c).map(([k, c]) => k + ': ' + c.lancadas + ' de ' + c.antes)])),
    precisao_celulas: (M.precisao || []).length + (M.precisao1493 || []).length, milhar: M.frotaMilhar,
    status: t('src-status'), sub: t('hdr-sub'), headline: t('headline'), cards: [...document.querySelectorAll('#cards .be-fig')].map(c => c.textContent.replace(/\\s+/g, ' ').trim()),
    chuva: window.ENG_CHUVA ? { fonte: window.ENG_CHUVA.fonte, meses: window.ENG_CHUVA.meses ? Object.keys(window.ENG_CHUVA.meses).length : 0, outubro_2026: window.ENG_CHUVA.meses ? window.ENG_CHUVA.meses['2026-10'] : null, erros: window.ENG_CHUVA.erros } : null,
    chuva_texto: t('c-status') } }"""
async def abrir(url, largura):
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}), args=['--no-sandbox'])
        movel = largura < 500
        c = await b.new_context(viewport={'width': largura, 'height': 900}, is_mobile=movel, has_touch=movel)
        pg = await c.new_page(); erros, rede = [], []
        pg.on('pageerror', lambda e: erros.append(str(e)))
        pg.on('requestfailed', lambda r: rede.append(r.url.split('?')[0][:120] + ' · ' + (r.failure or '')))
        pg.on('response', lambda r: r.status >= 400 and rede.append(f'{r.status} {r.url.split("?")[0][:120]}'))
        await pg.goto(url, wait_until='domcontentloaded', timeout=60000)
        await pg.wait_for_function('document.body.dataset.estado', timeout=90000)
        try: await pg.wait_for_function('window.ENG_CHUVA', timeout=90000)
        except Exception: pass
        r = await pg.evaluate(JS); r.update(url=url, largura=largura, erros=erros, rede=rede[:20], largura_doc=await pg.evaluate('document.documentElement.scrollWidth'))
        SAIDA.mkdir(parents=True, exist_ok=True)
        nome = ('githack' if 'githack' in url else 'local') + f'_{largura}'
        await pg.screenshot(path=str(SAIDA / f'fontes_reais_{nome}.png'), full_page=False)
        await pg.locator('#mais summary').click(); await pg.locator('#m-chuva').scroll_into_view_if_needed(); await pg.wait_for_timeout(400)
        await pg.screenshot(path=str(SAIDA / f'fontes_reais_{nome}_chuva.png'), full_page=False)
        await b.close(); return r
if __name__ == '__main__':
    res = []
    for u in sys.argv[1:]:
        for larg in (1440, 390):
            try: res.append(asyncio.run(abrir(u, larg)))
            except Exception as e: res.append({'url': u, 'largura': larg, 'falha': str(e)})
    SAIDA.mkdir(parents=True, exist_ok=True); (SAIDA / 'fontes_reais.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
    linhas = ['## Prévia Engenharia e Operações · fontes reais', '']
    for r in res:
        linhas.append(f"### {r['url']} · {r['largura']}px")
        if 'falha' in r: linhas.append(f"- Falhou ao abrir: {r['falha']}"); continue
        linhas += [f"- Estado: {r['estado']} · erros de script: {len(r['erros'])} · rolagem lateral: {'não' if r['largura_doc'] <= r['largura'] else 'sim'}",
                   f"- Fontes: `{json.dumps(r['fontes'], ensure_ascii=False)}`", f"- Competência: `{json.dumps(r['competencia'], ensure_ascii=False)}`",
                   f"- Cobertura parcial: `{json.dumps(r['cobertura'], ensure_ascii=False)}` · células com precisão integral: {r['precisao_celulas']} · linhas com milhar: `{r['milhar']}`",
                   f"- Precipitação: `{json.dumps(r['chuva'], ensure_ascii=False)}`", f"- Texto da precipitação: {r['chuva_texto']}", f"- Manchete: {r['headline']}", f"- Situação das fontes: {r['status']}",
                   f"- Falhas de rede: `{json.dumps(r['rede'], ensure_ascii=False)}`", '']
    md = '\n'.join(linhas); print(md)
    if os.environ.get('GITHUB_STEP_SUMMARY'): open(os.environ['GITHUB_STEP_SUMMARY'], 'a').write(md + '\n')
    sys.exit(0 if all(r.get('estado') == 'pronto' and not r.get('erros') for r in res) else 1)
