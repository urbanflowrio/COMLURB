"""Cenários da prévia de Engenharia e Operações com fontes simuladas.
As URLs publicadas (Google Sheets) são interceptadas e respondidas com as fixtures desta pasta.
Uso: python3 cenarios.py [cenario ...]   (servidor HTTP na raiz do repositório: PREVIA_BASE)"""
import asyncio, datetime, json, os, re, shutil, sys
from pathlib import Path
from playwright.async_api import async_playwright
AQUI = Path(__file__).resolve().parent
BASE = os.environ.get('PREVIA_BASE', 'http://localhost:8790/engenharia-operacional/previa-executiva/')
FX = AQUI / 'fixtures'
SAIDA = Path(os.environ.get('PREVIA_SAIDA', AQUI / 'resultados'))
GID = {'616621942': 'ind2025', '677183986': 'ind2026', '0': 'dte', '1898137343': 'coleta_domiciliar', '1599396593': 'coleta_seletiva', '1210816191': 'lixo_publico'}
CHROME = shutil.which('google-chrome')
def handler(cen, bloq=()):
    async def h(route):
        u = route.request.url
        if 'localhost' in u or '127.0.0.1' in u:
            if any(b in u for b in bloq): return await route.fulfill(status=404, body='')
            return await route.continue_()
        if 'papaparse' in u and os.environ.get('PREVIA_PAPAPARSE'): return await route.fulfill(path=os.environ['PREVIA_PAPAPARSE'], content_type='application/javascript')
        if 'papaparse' in u or 'jsdelivr' in u: return await route.continue_()
        if 'docs.google.com' in u:
            g = (re.search(r'gid=(\d+)', u) or [None, ''])[1]
            if cen in ('falha', 'falha_total') or 'tqx=out:json' in u: return await route.fulfill(status=404, body='')
            pasta = 'atual' if cen in ('falha_dte', 'chuva') else cen
            if cen == 'falha_dte' and g == '0': return await route.fulfill(status=404, body='')
            return await route.fulfill(path=str(FX / pasta / (GID[g] + '.csv')), content_type='text/csv')
        if 'open-meteo' in u and cen == 'chuva':
            d, dias, vals = datetime.date(2025, 5, 1), [], []
            while d <= datetime.date(2026, 11, 30): dias.append(d.isoformat()); vals.append(3.0 if d.month in (1, 2, 3, 12) else 1.0); d += datetime.timedelta(days=1)
            return await route.fulfill(status=200, content_type='application/json', body=json.dumps({'daily': {'time': dias, 'precipitation_sum': vals}}), headers={'Access-Control-Allow-Origin': '*'})
        return await route.fulfill(status=503, body='')
    return h
JS = """() => { const t=id=>document.getElementById(id)?.textContent.replace(/\\s+/g,' ').trim(); const L=s=>[...document.querySelectorAll(s)].map(c=>c.textContent.replace(/\\s+/g,' ').trim());
 return { estado: document.body.dataset.estado, sub: t('hdr-sub'), status: t('src-status'), headline: t('headline'), cards: L('#cards .be-fig'), comp: L('#comp-list li'),
  etr: t('w-etr-lead'), sel: t('w-sel-lead'), eq: t('w-eq-lead'), insights: L('#insights li'), conc: L('#conc li'), chuva: t('c-status') } }"""
async def interacoes(pg):
    out = {}
    for i in range(4):
        await pg.locator('#cards .be-fig').nth(i).click(); await pg.wait_for_timeout(250)
        out[f'card{i}'] = await pg.evaluate("[document.getElementById('q-title').textContent, document.getElementById('q-sub').textContent, document.getElementById('q-warn').hidden?'':document.getElementById('q-warn').textContent]")
    if await pg.locator('#q-nav button[data-i="selutil"]').count() == 0:
        await pg.click('#fronts button[data-f="sel"]')
    await pg.click('#fronts button[data-f="sel"]'); await pg.click('#q-nav button[data-i="selutil"]')
    out['selutil'] = await pg.evaluate("[document.getElementById('q-month').value, document.getElementById('q-total').innerText.replace(/\\n/g,' | ')]")
    opts = await pg.evaluate("[...document.getElementById('q-month').options].map(o=>o.value)")
    if len(opts) > 2:
        await pg.select_option('#q-month', opts[2]); out['troca_mes'] = await pg.evaluate("document.getElementById('q-sub').textContent")
    await pg.locator('#mais summary').click(); await pg.wait_for_timeout(200)
    for s, g in [('domiciliar', 'g'), ('lixo', 'v'), ('seletiva', 'g')]:
        await pg.select_option('#f-serv', s); await pg.select_option('#f-grp', g); await pg.wait_for_timeout(50)
        out['frota_' + s] = await pg.evaluate("[document.getElementById('f-mes').value, document.getElementById('f-total').innerText.replace(/\\n/g,' | '), document.querySelectorAll('#f-table tbody tr').length]")
    await pg.select_option('#f-serv', 'domiciliar'); await pg.select_option('#f-grp', 'g')
    ms = await pg.evaluate("[...document.getElementById('f-mes').options].map(o=>o.value+(o.text.includes('parcial')?'*':''))")
    out['frota_meses'] = ms[:3]
    par = [m for m in ms if m.endswith('*')]
    if par:
        await pg.select_option('#f-mes', par[0][:-1]); out['frota_parcial'] = await pg.evaluate("[document.getElementById('f-warn').textContent, document.getElementById('f-total').innerText.replace(/\\n/g,' | ')]")
    await pg.locator('#f-table button.xp').first.click(); out['expande'] = await pg.evaluate("document.querySelectorAll('#f-table tr.sub').length")
    return out
async def rodar(cen, largura=1440):
    bloq = ('contingencia.js', 'fleet-snapshot') if cen == 'falha_total' else ('contingencia.js',) if cen == 'falha_dte' else ()
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}), args=['--no-sandbox'])
        movel = largura < 500
        c = await b.new_context(viewport={'width': largura, 'height': 900}, is_mobile=movel, has_touch=movel)
        pg = await c.new_page(); erros = []
        pg.on('pageerror', lambda e: erros.append(str(e)))
        await pg.route('**/*', handler(cen, bloq))
        await pg.goto(BASE)
        await pg.wait_for_function('document.body.dataset.estado', timeout=40000)
        await pg.wait_for_timeout(1200)
        r = await pg.evaluate(JS); r['erros'] = erros; r['largura_doc'] = await pg.evaluate('document.documentElement.scrollWidth'); r['largura'] = largura
        if r['estado'] == 'pronto': r.update(await interacoes(pg))
        SAIDA.mkdir(parents=True, exist_ok=True)
        await pg.screenshot(path=str(SAIDA / f'{cen}_{largura}.png'), full_page=False)
        await b.close(); return r
def tem(txt, *partes): return all(p in (txt or '') for p in partes)
CHECKS = {
  'atual': lambda r: [('fontes publicadas', tem(r['status'], 'Fontes publicadas carregadas')),
    ('manchete outubro', tem(r['headline'], '271.764 t em outubro de 2026', '12.297 t')),
    ('cartão seletiva +1.040 t', tem(r['cards'][1], '+1.040 t (+8,1%)', 'Competência: outubro de 2026')),
    ('tratores −27,2 p.p.', tem(r['cards'][3], '57,4%', '−27,2 p.p.')),
    ('Jacarepaguá e Bangu 6.865 t', tem(r['insights'][0], '6.865 t')),
    ('seletiva frota em novembro', tem(r['comp'][1], 'Novembro de 2026') and tem(r['selutil'][1], '63,8%', 'novembro de 2026')),
    ('base parcial sem comparação', tem(r.get('frota_parcial', [''])[0], 'parcial', 'SG07S') and tem(r.get('frota_parcial', ['', ''])[1], 'comparação suspensa')),
    ('troca de mês', tem(r.get('troca_mes'), 'comparado a')),
    ('veículos por gerência', r.get('expande', 0) > 0)],
  'novo': lambda r: [('referência novembro', tem(r['sub'], 'Novembro de 2026 comparado a outubro de 2026')),
    ('cartões em novembro', all(tem(c, 'Competência: novembro de 2026') for c in r['cards'])),
    ('base domiciliar completa', r['frota_domiciliar'][0] == '2026-11'),
    ('insights recalculados', tem(r['insights'][0], 'novembro'))],
  'parcial': lambda r: [('estações em outubro', tem(r['cards'][0], 'Competência: outubro de 2026')),
    ('aviso de parcial', tem(r['comp'][0], '3 de 5') and tem(r['card0'][2], 'parcial')),
    ('equipamentos em novembro', tem(r['cards'][3], 'Competência: novembro de 2026'))],
  'falha': lambda r: [('aviso de contingência', tem(r['status'], 'contingência')), ('manchete preservada', tem(r['headline'], '271.764 t')), ('aviso na consulta', tem(r['card0'][2], 'contingência'))],
  'falha_dte': lambda r: [('DTE sem dado', tem(r['cards'][0], 'Sem dado') and tem(r['cards'][3], 'Sem dado')), ('seletiva mantida', tem(r['cards'][1], '13.924')), ('sem zeros', '0 t' not in r['cards'][0])],
  'falha_total': lambda r: [('estado vazio', r['estado'] == 'vazio'), ('mensagem sem zeros', tem(r['headline'], 'Nenhum valor é exibido como zero'))],
  'chuva': lambda r: [('precipitação pelo apoio', tem(r['chuva'], 'Open-Meteo'))],
}
if __name__ == '__main__':
    cens = sys.argv[1:] or ['atual', 'novo', 'parcial', 'falha', 'falha_dte', 'falha_total', 'chuva']
    tudo, falhas = {}, 0
    for cen in cens:
        for larg in ([1440, 390] if cen == 'atual' else [1440]):
            r = asyncio.run(rodar(cen, larg))
            ch = CHECKS[cen](r) if r['estado'] else [('carregou', False)]
            ch += [('sem erro de script', not r['erros']), ('sem rolagem lateral', r['largura_doc'] <= larg)]
            r['checks'] = ch; tudo[f'{cen}_{larg}'] = r
            ok = all(v for _, v in ch); falhas += not ok
            print(f"{'OK ' if ok else 'FALHOU'} {cen} {larg}px: " + '; '.join(f"{n} {'✓' if v else '✗'}" for n, v in ch))
    SAIDA.mkdir(parents=True, exist_ok=True); (SAIDA / 'cenarios.json').write_text(json.dumps(tudo, ensure_ascii=False, indent=1))
    sys.exit(1 if falhas else 0)
