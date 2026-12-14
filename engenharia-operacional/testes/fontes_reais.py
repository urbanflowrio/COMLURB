"""Abre a prévia sem interceptar nada: lê as planilhas publicadas e consulta INMET e Open-Meteo de verdade.
Uso: python3 fontes_reais.py URL [URL ...]   (resultado em PREVIA_SAIDA/fontes_reais.json)"""
import asyncio, json, os, re, shutil, sys
from pathlib import Path
from playwright.async_api import async_playwright
SAIDA = Path(os.environ.get('PREVIA_SAIDA', Path(__file__).resolve().parent / 'resultados'))
CHROME = shutil.which('google-chrome')
JS = """() => { const M = window.ENG_MODELO || {}; const I = window.ENG_IND || {}; const ult = id => { for (const f of Object.values(I)) for (const x of f.inds) if (x.id === id) return x._a.ult == null ? null : M.months[x._a.ult]; return null; };
  const t = id => document.getElementById(id)?.textContent.replace(/\\s+/g, ' ').trim();
  return { estado: document.body.dataset.estado, fontes: M.fontes, meses: M.months && [M.months[0], M.months[M.months.length - 1]],
    competencia: { estacoes: ult('etr'), seletiva_total: ult('selvol'), seletiva_frota: ult('selutil'), frota_propria: ult('propria'), equipamentos: ult('corte') },
    frota_meses: M.fleet && Object.fromEntries(Object.entries(M.fleet).map(([s, rs]) => { const ms = [...new Set(rs.map(r => r[0]))].sort().slice(-3); return [s, ms.map(m => m + ': ' + new Set(rs.filter(r => r[0] === m).map(r => r[2])).size + ' gerências, ' + rs.filter(r => r[0] === m).length + ' linhas')]; })),
    cobertura: M.cobertura && Object.fromEntries(Object.entries(M.cobertura).map(([s, o]) => [s, Object.entries(o).filter(([, c]) => c).map(([k, c]) => k + ': ' + c.lancadas + ' de ' + c.antes)])),
    precisao_celulas: (M.precisao || []).length + (M.precisao1493 || []).length, milhar: M.frotaMilhar,
    status: t('src-status'), sub: t('hdr-sub'), headline: t('headline'), cards: [...document.querySelectorAll('#cards .be-fig')].map(c => c.textContent.replace(/\\s+/g, ' ').trim()),
    chuva: window.ENG_CHUVA ? { fonte: window.ENG_CHUVA.fonte, meses: window.ENG_CHUVA.meses ? Object.keys(window.ENG_CHUVA.meses).length : 0, outubro_2026: window.ENG_CHUVA.meses ? window.ENG_CHUVA.meses['2026-10'] : null, erros: window.ENG_CHUVA.erros } : null,
    chuva_texto: t('c-status'), abas1493_faltando: M.abas1493Faltando, abas1493_divergentes: M.abas1493Divergentes } }"""
async def abrir(url, largura):
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}), args=['--no-sandbox'])
        movel = largura < 500
        c = await b.new_context(viewport={'width': largura, 'height': 900}, is_mobile=movel, has_touch=movel)
        pg = await c.new_page(); erros, rede, cons = [], [], []
        pg.on('console', lambda m: m.type in ('error', 'warning') and cons.append(m.type + ': ' + m.text[:200]))
        pg.on('pageerror', lambda e: erros.append(str(e)))
        pg.on('requestfailed', lambda r: rede.append(r.url.split('?')[0][:120] + ' · ' + (r.failure or '')))
        pg.on('response', lambda r: r.status >= 400 and rede.append(f'{r.status} {r.url.split("?")[0][:120]}'))
        resp = await pg.goto(url, wait_until='domcontentloaded', timeout=60000)
        aviso = None
        if 'Notice' in (await pg.title()):
            aviso = (await pg.locator('body').inner_text())[:400]
            alvo = pg.locator('a, button').filter(has_text=re.compile('continu|proceed|view|open|visualiz|prosseg', re.I)).first
            if await alvo.count(): await alvo.click(); await pg.wait_for_load_state('domcontentloaded')
        try: await pg.wait_for_function('document.body.dataset.estado', timeout=90000)
        except Exception as e:
            r = {'url': url, 'largura': largura, 'falha': 'página não terminou de carregar: ' + str(e)[:120], 'http': resp.status if resp else None, 'tipo': resp.headers.get('content-type') if resp else None,
                 'titulo': await pg.title(), 'aviso': aviso, 'rede': rede[:25], 'console': cons[:25], 'erros': erros}
            await b.close(); return r
        try: await pg.wait_for_function('window.ENG_CHUVA', timeout=90000)
        except Exception: pass
        r = await pg.evaluate(JS); r.update(aviso=aviso, url_final=pg.url, url=url, largura=largura, erros=erros, rede=rede[:20], console=cons[:15], largura_doc=await pg.evaluate('document.documentElement.scrollWidth'))
        SAIDA.mkdir(parents=True, exist_ok=True)
        nome = ('githack' if 'githack' in url else 'htmlpreview' if 'htmlpreview' in url else 'local') + f'_{largura}'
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
        if 'falha' in r: linhas.append(f"- Falhou ao abrir: {r['falha']} · HTTP {r.get('http')} · {r.get('tipo')} · título: {r.get('titulo')} · aviso: {r.get('aviso')}"); linhas.append(f"- Rede: `{json.dumps(r.get('rede'), ensure_ascii=False)}`"); linhas.append(f"- Console: `{json.dumps(r.get('console'), ensure_ascii=False)}`"); linhas.append(f"- Erros: `{json.dumps(r.get('erros'), ensure_ascii=False)}`"); continue
        linhas += [f"- Aviso intermediário: {r.get('aviso')} · URL final: {r.get('url_final')}", f"- Estado: {r['estado']} · erros de script: {len(r['erros'])} · rolagem lateral: {'não' if r['largura_doc'] <= r['largura'] else 'sim'}",
                   f"- Fontes: `{json.dumps(r['fontes'], ensure_ascii=False)}`", f"- Competência: `{json.dumps(r['competencia'], ensure_ascii=False)}`",
                   f"- Meses da base de frota: `{json.dumps(r.get('frota_meses'), ensure_ascii=False)}`",
                   f"- Cobertura parcial: `{json.dumps(r['cobertura'], ensure_ascii=False)}` · células com precisão integral: {r['precisao_celulas']} · linhas com milhar: `{r['milhar']}`",
                   f"- Precipitação entregue por: **{(r.get('chuva') or {}).get('fonte') or 'nenhuma fonte'}** · detalhe: `{json.dumps(r['chuva'], ensure_ascii=False)}`", f"- Texto da precipitação: {r['chuva_texto']}", f"- Manchete: {r['headline']}", f"- Situação das fontes: {r['status']}",
                   f"- Falhas de rede: `{json.dumps(r['rede'], ensure_ascii=False)}`", f"- Console: `{json.dumps(r.get('console'), ensure_ascii=False)}`", '']
    md = '\n'.join(linhas); print(md)
    if os.environ.get('GITHUB_STEP_SUMMARY'): open(os.environ['GITHUB_STEP_SUMMARY'], 'a').write(md + '\n')
    # Critérios de reprovação: página não renderizou, erro de script, planilha esperada fora da fonte publicada.
    VIVO = {'publicada', 'live', 'combined'}
    falhas = []
    for r in res:
        rot = f"{'link de prévia' if 'githack' in r['url'] else 'local'} {r['largura']}px"
        if 'falha' in r or r.get('estado') != 'pronto': falhas.append(f"{rot}: página não renderizou ({r.get('falha') or r.get('estado')})"); continue
        if r.get('erros'): falhas.append(f"{rot}: erro de script {r['erros'][:2]}")
        f_ = r.get('fontes') or {}
        if f_.get('dte') not in VIVO: falhas.append(f"{rot}: Relatório Mensal DTE em {f_.get('dte')}")
        for t in f_.get('tabelas1493', []):
            if t.get('gid') and t.get('modo') not in VIVO: falhas.append(f"{rot}: Tabela 1493 {t.get('ano')} em {t.get('modo')}")
        for s_, m in (f_.get('frota') or {}).items():
            if m not in VIVO: falhas.append(f"{rot}: frota {s_} em {m}")
        if not (r.get('status') or '').startswith('Fontes publicadas carregadas'): falhas.append(f"{rot}: aviso de fonte na página: {r.get('status')}")
    md2 = '\n'.join(['### Verificação', ''] + ([f'- REPROVADO: {x}' for x in falhas] or ['- Aprovado: todas as planilhas esperadas vieram da fonte publicada e o link de prévia renderizou.']))
    print(md2)
    if os.environ.get('GITHUB_STEP_SUMMARY'): open(os.environ['GITHUB_STEP_SUMMARY'], 'a').write(md2 + '\n')
    sys.exit(1 if falhas else 0)
