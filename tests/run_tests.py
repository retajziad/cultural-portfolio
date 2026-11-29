"""Automated QA for the cultural portfolio (V4 — Long Exposure, English only).

Usage:
  npm run build:preview            # or: PREVIEW=1 node build.mjs
  python3 tests/run_tests.py       # serves ./dist on 127.0.0.1:8765 and runs every check

Needs Python 3 + Playwright (pip install playwright) and a Chromium/Chrome binary.
Set CHROME=/path/to/chrome if it is not at /usr/bin/google-chrome.
Writes tests/results.json and exits non-zero on any failure.
"""
import asyncio, functools, http.server, html, json, os, re, socketserver, sys, threading
from urllib.parse import urlparse
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
PORT = 8765
BASE = f'http://127.0.0.1:{PORT}/'
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
ALLOWED_HOSTS = {'127.0.0.1'}
WIDTHS = [360, 390, 768, 1440]
FORBIDDEN = ['Qiddiya', 'القدية', 'Qormuz', 'قرمز', 'TODO', 'lorem']

results = []
def check(name, ok, detail=''):
    results.append({'test': name, 'pass': bool(ok), 'detail': detail})
    print(('PASS ' if ok else 'FAIL ') + name + (f' — {detail}' if detail and not ok else ''))

def pages():
    out = []
    for root, _, files in os.walk(DIST):
        for f in files:
            if f == 'index.html':
                rel = os.path.relpath(os.path.join(root, f), DIST).replace(os.sep, '/')
                out.append(rel)
    return sorted(out)

def static_checks():
    bad, n = [], 0
    ids_cache = {}
    def ids(f):
        if f not in ids_cache: ids_cache[f] = set(re.findall(r'id="([^"]+)"', open(f, encoding='utf8').read()))
        return ids_cache[f]
    for p in pages() + ['404.html']:
        f = os.path.join(DIST, p); s = open(f, encoding='utf8').read()
        for word in FORBIDDEN:
            if word in s: bad.append((p, 'forbidden term: ' + word))
        for attr, v in re.findall(r'(href|src|srcset)="([^"]+)"', s):
            for u in ([x.strip().split(' ')[0] for x in v.split(',')] if attr == 'srcset' else [v]):
                u = html.unescape(u)
                if re.match(r'^(https?:|mailto:|data:)', u): continue
                n += 1
                path, _, frag = u.partition('#')
                t = os.path.join(DIST, path.lstrip('/')) if u.startswith('/') else (os.path.normpath(os.path.join(os.path.dirname(f), path)) if path else f)
                if os.path.isdir(t): t = os.path.join(t, 'index.html')
                if not os.path.exists(t): bad.append((p, u)); continue
                if frag and t.endswith('.html') and frag not in ids(t): bad.append((p, u + ' (anchor)'))
    check(f'static: {n} internal references resolve, no forbidden terms', not bad, str(bad[:8]))
    check('static: 16 English index pages built; no /ar/ tree', len(pages()) == 16 and not os.path.exists(os.path.join(DIST, 'ar')), str(len(pages())))
    arabic, rtl = [], []
    for root, _, files in os.walk(DIST):
        for fn in files:
            if fn.endswith(('.html', '.css', '.js', '.xml', '.txt')):
                t = open(os.path.join(root, fn), encoding='utf8').read()
                if re.search(r'[\u0600-\u06FF]', t): arabic.append(fn)
                if re.search(r'dir="rtl"|hreflang=|lang-switch|lang="ar"|\[dir=|IBM Plex Sans Arabic|Naskh', t): rtl.append(fn)
    check('static: no Arabic text, RTL rules, language switcher or hreflang anywhere in the build', not arabic and not rtl, str((arabic[:5], rtl[:5])))
    alls = ''.join(open(os.path.join(DIST, p), encoding='utf8').read() for p in pages())
    check('static: Al Sadu links use the current UNESCO record; old RL/01586 absent', 'traditional-weaving-of-al-sadu-02158' in alls and '01586' not in alls)
    worlds = set()
    for p in pages():
        if p.startswith('work/') and p.count('/') == 2:
            m = re.search(r'class="case (w-[a-z]+)"', open(os.path.join(DIST, p), encoding='utf8').read())
            if m: worlds.add(m.group(1))
    check('static: all 10 case studies have their own art-directed world', len(worlds) == 10, str(sorted(worlds)))
    ph = [p for p in pages() if re.search(r'Awaiting original document|class="pending|class="slot|to be added', open(os.path.join(DIST, p), encoding='utf8').read())]
    check('static: no empty frames or missing-material placeholders', not ph, str(ph))

def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    handler = functools.partial(Quiet, directory=DIST)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd

async def sweep(browser):
    external, errors, overflow, langdir = set(), [], [], []
    for w in WIDTHS:
        ctx = await browser.new_context(viewport={'width': w, 'height': 900}, reduced_motion='reduce')
        pg = await ctx.new_page()
        cur = {'p': ''}
        pg.on('console', lambda m: errors.append((cur['p'], w, m.text)) if m.type == 'error' and 'fonts.g' not in m.text else None)
        pg.on('pageerror', lambda e: errors.append((cur['p'], w, str(e))))
        pg.on('request', lambda r: external.add(urlparse(r.url).hostname))
        for p in pages():
            cur['p'] = p
            await pg.goto(BASE + p, wait_until='load')
            sw = await pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
            if sw > 0: overflow.append((p, w, sw))
            if w == 1440:
                lang, d = await pg.evaluate('[document.documentElement.lang, getComputedStyle(document.documentElement).direction]')
                if (lang, d) != ('en', 'ltr'): langdir.append((p, lang, d))
        await ctx.close()
    n = len(pages())
    check(f'sweep: no horizontal overflow on {n} pages × {WIDTHS}', not overflow, str(overflow[:6]))
    check(f'sweep: no console or page errors on {n} pages × {len(WIDTHS)} widths', not errors, str(errors[:6]))
    check('sweep: every page is lang=en, left-to-right', not langdir, str(langdir[:6]))
    extra = sorted(h for h in external if h and h not in ALLOWED_HOSTS)
    check('sweep: no third-party requests (fonts self-hosted)', not extra, str(extra))

async def lab_tests(browser, lang):
    pre = 'ar/' if lang == 'ar' else ''
    T = lambda s: f'lab[{lang}]: {s}'
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900})
    pg = await ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    url = BASE + pre + 'lab/index.html'
    await pg.goto(url)
    visible = lambda sel: pg.evaluate(f"[...document.querySelectorAll('{sel}')].filter(e=>!e.hidden && e.offsetParent!==null).map(e=>e.dataset.frame||e.dataset.lensPanel||e.id)")

    tabs = await pg.evaluate("[...document.querySelectorAll('[role=tab]')].map(t=>[t.id,t.getAttribute('aria-selected'),t.getAttribute('aria-controls')])")
    check(T('three tabs with aria-controls; Experience selected first'), len(tabs) == 3 and tabs[0][1] == 'true' and all(t[2] for t in tabs), str(tabs))
    check(T('only one view panel visible'), await visible('[role=tabpanel]') == ['experience'])
    check(T('only frame A visible at start'), await visible('[data-frame]') == ['A'])

    # keyboard on tabs
    await pg.focus('#tab-experience')
    await pg.keyboard.press('ArrowLeft' if lang == 'ar' else 'ArrowRight')
    sel = await pg.evaluate("document.querySelector('[role=tab][aria-selected=true]').id")
    focused = await pg.evaluate('document.activeElement.id')
    check(T('arrow key moves to Programme tab (RTL-aware) and focuses it'), sel == 'tab-programme' and focused == 'tab-programme', f'{sel} {focused}')
    await pg.keyboard.press('End'); check(T('End selects Verify'), await pg.evaluate("document.querySelector('[role=tab][aria-selected=true]').id") == 'tab-verify')
    await pg.keyboard.press('Home'); check(T('Home selects Experience'), await pg.evaluate("document.querySelector('[role=tab][aria-selected=true]').id") == 'tab-experience')
    check(T('hash follows view'), (await pg.evaluate('location.hash')) == '#experience')

    # frames + live region + focus
    await pg.focus('[data-frame="A"] [data-frame-next]'); await pg.keyboard.press('Enter')
    check(T('Enter on "next" shows frame B'), await visible('[data-frame]') == ['B'])
    live = await pg.text_content('[data-xp-live]')
    check(T('live region announces frame change'), bool(live and live.strip()), live)
    check(T('focus moves to frame B heading'), await pg.evaluate('document.activeElement.id') == 'frame-B-h')

    # lenses
    await pg.click('[data-lens="practice"]')
    st = await pg.evaluate("[document.querySelector('[data-lens=practice]').getAttribute('aria-expanded'), !document.getElementById('lens-practice').hidden, !!document.querySelector('#lens-practice a[href*=\"ich.unesco.org\"]')]")
    check(T('Practice thread opens, expanded state set, cites UNESCO'), st == ['true', True, True], str(st))
    await pg.keyboard.press('Escape')
    st = await pg.evaluate("[document.querySelector('[data-lens=practice]').getAttribute('aria-expanded'), document.getElementById('lens-practice').hidden, document.activeElement.dataset.lens]")
    check(T('Escape closes thread and returns focus to its button'), st == ['false', True, 'practice'], str(st))
    await pg.click('[data-lens="people"]')
    seen = await pg.evaluate("document.querySelectorAll('.lens-btn.is-seen').length")
    check(T('opened threads are remembered (2 seen)'), seen == 2, str(seen))

    # context across views
    await pg.click('#tab-programme')
    cur_row = await pg.evaluate("[...document.querySelectorAll('[data-frame-row].is-current')].map(r=>r.dataset.frameRow)")
    check(T('Programme view highlights the arc row for the current frame (B)'), cur_row == ['B'], str(cur_row))
    await pg.click('#tab-verify')
    await pg.check('[data-ver-current]')
    hl = await pg.evaluate("[...document.querySelectorAll('.claims tr.is-current')].map(r=>r.dataset.where)")
    check(T('Verify view highlights claims behind the current frame'), len(hl) > 0 and set(hl) == {'B'}, str(hl))
    await pg.click('#tab-experience')
    st = await pg.evaluate("[[...document.querySelectorAll('[data-frame]')].filter(f=>!f.hidden).map(f=>f.dataset.frame), document.querySelectorAll('.lens-btn.is-seen').length]")
    check(T('returning to Experience keeps frame and threads (no reset)'), st == [['B'], 2], str(st))

    # back/next without reset
    await pg.click('[data-frame="B"] [data-frame-next]'); await pg.click('[data-frame="C"] [data-frame-prev]')
    st = await pg.evaluate("document.querySelectorAll('.lens-btn.is-seen').length")
    check(T('Back from C to B keeps opened threads'), st == 2, str(st))

    # reflection + reveal
    await pg.click('[data-goto-frame="D"]')
    await pg.click('label.choice:nth-of-type(2)')
    await pg.click('[data-reveal]')
    st = await pg.evaluate("[document.querySelector('[role=tab][aria-selected=true]').id, [...document.querySelectorAll('[data-journey-map] .is-chosen')].map(l=>l.dataset.station), location.hash]")
    check(T('reveal switches to Programme and marks the chosen station (2)'), st[0] == 'tab-programme' and st[1] == ['2'], str(st))

    # busy-day decision
    await pg.click('.ops__toggle label:nth-child(2)')
    st = await pg.evaluate("[document.querySelector('[data-ops]').dataset.mode, getComputedStyle(document.querySelector('.of--lane')).display, document.querySelector('[data-ops-live]').textContent.length>0, document.querySelectorAll('.ops-table tr.is-kept').length]")
    check(T('busy-day toggle changes mode, reveals viewing-only lane, announces, keeps 2 fixed rows'), st[0] == 'busy' and st[1] != 'none' and st[2] and st[3] == 2, str(st))
    await pg.click('.ops__toggle label:nth-child(1)')
    check(T('standard mode restores'), await pg.evaluate("document.querySelector('[data-ops]').dataset.mode") == 'standard')
    lbl = await pg.text_content('.ops__label')
    check(T('decision labelled hypothetical'), ('Hypothetical' in lbl) or ('افتراضي' in lbl), lbl)

    # pilot
    pilot = await pg.text_content('#p-pilot')
    rows = await pg.evaluate("document.querySelectorAll('.pilot-table tbody tr').length")
    check(T('pilot shows "not conducted" and no result rows'), (('Pilot not conducted' in pilot) or ('لم يُجرَ الاختبار' in pilot)) and rows == 1 and '%' not in pilot, str(rows))

    # verify filter
    await pg.click('#tab-verify'); await pg.click('[data-ver-filters] [data-cat="pending"]')
    st = await pg.evaluate("[...document.querySelectorAll('.claims tbody tr')].filter(r=>!r.hidden).map(r=>r.dataset.cat)")
    check(T('category filter shows only matching claims'), len(st) > 0 and set(st) == {'pending'}, str(st))
    dec = await pg.evaluate("document.querySelectorAll('.decision').length")
    check(T('decision log present (≥3 entries)'), dec >= 3, str(dec))

    # hash deep links
    p2 = await ctx.new_page(); await p2.goto(url + '#verify')
    check(T('#verify deep link opens Verify'), await p2.evaluate("document.querySelector('[role=tab][aria-selected=true]').id") == 'tab-verify')
    await p2.evaluate("sessionStorage.clear()"); await p2.goto(url + '#p-ops'); await p2.wait_for_timeout(100)
    check(T('#p-ops deep link opens Programme'), await p2.evaluate("document.querySelector('[role=tab][aria-selected=true]').id") == 'tab-programme')

    # accessible names
    unnamed = await pg.evaluate("""[...document.querySelectorAll('button, a, input')].filter(e=>{const n=(e.getAttribute('aria-label')||e.textContent||'').trim(); const lab=e.labels&&e.labels.length; return !n && !lab}).map(e=>e.outerHTML.slice(0,80))""")
    check(T('every button, link and input has an accessible name'), not unnamed, str(unnamed[:4]))
    check(T('no page errors'), not errs, str(errs[:3]))
    await ctx.close()

    # reduced motion
    ctx = await browser.new_context(viewport={'width': 390, 'height': 800}, reduced_motion='reduce'); pg = await ctx.new_page()
    await pg.goto(url)
    an = await pg.evaluate("getComputedStyle(document.querySelector('.xp-band__move')).animationName")
    check(T('reduced motion disables pattern drift'), an == 'none', an)
    # mobile menu escape
    await pg.click('[data-menu]'); o = await pg.get_attribute('[data-menu]', 'aria-expanded')
    await pg.keyboard.press('Escape'); c = await pg.get_attribute('[data-menu]', 'aria-expanded')
    check(T('mobile menu opens and Escape closes it (390px)'), o == 'true' and c == 'false', f'{o} {c}')
    await ctx.close()

    # no-JS fallback
    ctx = await browser.new_context(java_script_enabled=False); pg = await ctx.new_page(); await pg.goto(url)
    st = await pg.evaluate("[document.querySelectorAll('[role=tabpanel]:not([hidden])').length, document.querySelectorAll('[data-frame]:not([hidden])').length, document.querySelectorAll('[data-lens-panel]:not([hidden])').length]")
    check(T('without JavaScript all 3 views, 4 frames and 3 threads are readable'), st == [3, 4, 3], str(st))
    await ctx.close()

async def home_tests(browser):
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}); pg = await ctx.new_page()
    await pg.goto(BASE + 'index.html')
    st = await pg.evaluate("""(()=>{const a=document.querySelector('.hx a.btn--signal[href*="lab"]'); const r=a.getBoundingClientRect(); const pr=document.querySelector('.hx__proof[href*="beit-al-thaqafa"]'); return [!!a, r.bottom < innerHeight, !!pr && pr.getBoundingClientRect().bottom <= innerHeight, !!document.querySelector('.hd__lab a[href*="lab"]')]})()""")
    check('home: Lab entrance and delivered-workshop proof inside the first viewport; Lab first in nav', st == [True, True, True, True], str(st))
    n = await pg.evaluate("document.querySelectorAll('.ix__row').length")
    check('home: all ten exposures indexed, each with a status glyph and source → made line', n == 10 and await pg.evaluate("document.querySelectorAll('.ix__row .light__g').length") >= 10 and await pg.evaluate("document.querySelectorAll('.ix__row .xline').length") == 10, str(n))
    rooms = await pg.evaluate("Array.from(document.querySelectorAll('.room')).map(a=>a.getAttribute('href').split('#')[1])")
    check('home: three Lab rooms link to #experience/#programme/#verify', rooms == ['experience', 'programme', 'verify'], str(rooms))
    await pg.goto(BASE + 'work/beit-al-thaqafa-saudi-fashion/index.html')
    t = await pg.text_content('main')
    check('workshop: typographic case study, delivered status, no photo placeholders', 'Delivered' in t and await pg.evaluate("document.querySelectorAll('.bs-hero, .ch').length") >= 5 and 'Awaiting' not in t)
    await pg.goto(BASE + 'work/starry-night/index.html')
    check('preserved: Starry Night renders a full case study', await pg.evaluate("document.querySelectorAll('.ch').length") >= 4)
    await pg.goto(BASE + 'archive/index.html')
    check('preserved: Maheer remains in archive', 'Maheer' in await pg.text_content('main'))
    await pg.goto(BASE + 'work/index.html?filter=performing')
    st = await pg.evaluate("[document.querySelectorAll('[data-index] > li:not([hidden])').length, document.querySelector('[data-filter-status]').textContent]")
    check('work: filter from ?filter= narrows the register and announces it', st[0] >= 1 and st[0] < 10 and 'Showing' in st[1], str(st))
    await ctx.close()
    ctx = await browser.new_context(viewport={'width': 390, 'height': 844}); pg = await ctx.new_page()
    await pg.goto(BASE + 'index.html')
    st = await pg.evaluate("""(()=>{const a=document.querySelector('.hx a.btn--signal[href*="lab"]'); return a.getBoundingClientRect().bottom < innerHeight})()""")
    check('home (390px): Lab entrance inside the first viewport', st)
    await ctx.close()

async def workshop_tests(browser):
    """Saudi Fashion Workshop V6: delivered vs retrospective vs proposed, no invented history, real PDFs."""
    import urllib.request, subprocess
    T = lambda x: f'workshop: {x}'
    route = 'work/beit-al-thaqafa-saudi-fashion/'
    src = open(os.path.join(DIST, route, 'index.html'), encoding='utf8').read()
    art = src[src.index('<article'):src.index('<nav class="nextx"')]  # exclude the 'next exposure' teaser for another project
    text = re.sub(r'<[^>]+>', ' ', art)
    banned = ['Qiddiya', 'ATS', '2024', '2025', 'Team member', 'team', 'testimonial', 'grandmother', 'attendees', 'learned that', 'the audience learned', 'participants said', 'sold out', 'Undated in source']
    found = [b for b in banned if b in text]
    counts = re.findall(r'\b\d+\s+(?:attendees|participants|people|visitors|guests)', text)
    check(T('no invented year, attendance, quotes, team or programme-application references'), not found and not counts, str((found, counts)))
    check(T('no photographs or stock images on the page (typography and diagrams only)'), '<img' not in art)
    need = ['The Stories We Wear', 'Workshop Facilitator', 'Delivered public workshop. Historical date and participant figures are not shown because they have not been verified.',
            'Delivered — original workshop', 'Retrospective — 2026 portfolio analysis', 'Proposed 2026 — not delivered', 'Proposed 2026 · Not delivered',
            'Not the timetable of the historical workshop.', 'not a reproduction of an original project schedule', 'Not the original workshop briefing document.',
            'not sources used in the original workshop']
    missing = [n for n in need if n not in src]
    check(T('hero, role, status line and every status label present'), not missing, str(missing))
    plate = src[src.index('class="plate-label"'):src.index('</dl>', src.index('class="plate-label"'))]
    check(T('project record omits Year and Collaborators rather than showing placeholders'), '<dt>Year</dt>' not in plate and 'Collaborators' not in plate and 'Delivered' in plate)
    links = re.findall(r'href="([^"]*docs/beit-al-thaqafa/([^"]+\.pdf))"[^>]*download="([^"]+)"', src)
    check(T('three PDF download links with correct filenames'), len(links) == 3 and all(a[1] == a[2] for a in links), str(links))
    res = []
    for href, fn, _ in links:
        with urllib.request.urlopen(BASE + route + href) as r:
            body = r.read(); orig = open(os.path.join(ROOT, 'public', 'docs', 'beit-al-thaqafa', fn), 'rb').read()
            pages = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', os.path.join(ROOT, 'public', 'docs', 'beit-al-thaqafa', fn)], capture_output=True, text=True).stdout).group(1))
            card = src[src.index(fn):src.index('</a>', src.index(fn))]
            label_ok = f'{pages} pages' in card and f'{round(len(orig) / 1000)} KB' in card and '2026' in card
            res.append(r.status == 200 and 'pdf' in r.headers.get('Content-Type', '') and body == orig and label_ok)
    check(T('each PDF returns 200 application/pdf, byte-matches the supplied file, and its card states the true page count, size and 2026 status'), res == [True, True, True], str(res))
    # home + work summaries
    home = open(os.path.join(DIST, 'index.html'), encoding='utf8').read()
    def row(h, slug):
        rows = re.findall(r'<li class="ix__row".*?</li>', h, re.S)
        return next(r for r in rows if f'{slug}/' in r)
    w, hf = row(home, 'beit-al-thaqafa-saudi-fashion'), row(home, 'hirfatna')
    check(T('home index: workshop marked Delivered; Hirfatna is not (concept + proposed)'), 'light--delivered' in w and 'The Stories We Wear' in w and 'light--delivered' not in hf and 'light--competition' in hf)
    work = open(os.path.join(DIST, 'work', 'index.html'), encoding='utf8').read()
    check(T('work register carries the same distinction'), 'light--delivered' in row(work, 'beit-al-thaqafa-saudi-fashion') and 'light--delivered' not in row(work, 'hirfatna'))
    # interaction
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}); pg = await ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(BASE + route + 'index.html')
    st = await pg.evaluate("""(()=>{const h=document.querySelector('h1'); return [document.querySelectorAll('h1').length, h.textContent.includes('The Stories We Wear'), document.title, document.querySelector('meta[name=description]').content]})()""")
    check(T('one h1 with the title; page title and description index the delivered role'), st[0] == 1 and st[1] and st[2].startswith('The Stories We Wear') and 'Delivered' in st[3] and 'Workshop Facilitator' in st[3], str(st))
    st = await pg.evaluate("""(()=>{const f=[...document.querySelectorAll('.ska__item fieldset')]; return [f.length, f.every(x=>x.querySelector('legend') && x.querySelectorAll('input[type=radio]').length===3 && [...x.querySelectorAll('input')].every(i=>i.closest('label'))), document.querySelectorAll('.ska__ans').length]})()""")
    check(T('SEE / KNOW / ASK exercise: 6 labelled radio groups with legends, answers available without JS'), st == [6, True, 6], str(st))
    await pg.click('.ska__item:nth-child(3) label:has(input[value=KNOW])')
    fb = await pg.text_content('.ska__item:nth-child(3) [data-ska-fb]')
    await pg.click('.ska__item:nth-child(5) label:has(input[value=SEE])')
    fb2 = await pg.text_content('.ska__item:nth-child(5) [data-ska-fb]')
    check(T('exercise feedback: correct and incorrect answers are announced'), fb.startswith('Yes') and fb2.startswith('Not quite: this one is ASK'), f'{fb} | {fb2}')
    await pg.focus('.ska__item:nth-child(1) input[value=SEE]'); await pg.keyboard.press('ArrowRight')
    st = await pg.evaluate("document.activeElement.value + ':' + document.activeElement.checked")
    check(T('exercise is keyboard operable (arrow keys move within a group)'), st == 'KNOW:true', st)
    await pg.focus('.wdocs__a'); outline = await pg.evaluate("getComputedStyle(document.activeElement).outlineStyle")
    check(T('download links show a visible focus outline'), outline not in ('none', ''), outline)
    check(T('no page errors'), not errs, str(errs))
    await ctx.close()
    ctx = await browser.new_context(viewport={'width': 390, 'height': 844}, java_script_enabled=False); pg = await ctx.new_page()
    await pg.goto(BASE + route + 'index.html')
    await pg.click('.ska__item:nth-child(5) summary')
    check(T('without JavaScript the practice answers are still readable'), 'ASK' in await pg.text_content('.ska__item:nth-child(5) .ska__ans'))
    await ctx.close()
    for wdt in [375, 768, 1440]:
        ctx = await browser.new_context(viewport={'width': wdt, 'height': 900}); pg = await ctx.new_page()
        await pg.goto(BASE + route + 'index.html')
        st = await pg.evaluate("""(()=>{const sw=document.documentElement.scrollWidth-document.documentElement.clientWidth; const clipped=[...document.querySelectorAll('h1,h2,h3,.wdocs__a,.ska__item,.wagenda__list li,.wthread__s')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && (r.right>innerWidth+1||r.left<-1)}).length; const order=['.bs-hero','.plate-label','#question','#contribution','#process','#experience','#repeat','#journey','#documents','#reflection'].map(q=>document.querySelector(q).getBoundingClientRect().top+scrollY); return [sw, clipped, order.every((v,i,a)=>!i||v>a[i-1])]})()""")
        check(T(f'{wdt}px: no overflow or clipping; reading order follows the approved section order'), st == [0, 0, True], str(st))
        await ctx.close()

async def hirfatna_tests(browser):
    """Hirfatna V5: authorship, 2025/2026 separation, no unsupported currency, real PDF downloads."""
    import urllib.request
    T = lambda x: f'hirfatna: {x}'
    page = os.path.join(DIST, 'work', 'hirfatna', 'index.html')
    html_src = open(page, encoding='utf8').read()
    text = re.sub(r'<[^>]+>', ' ', html_src)
    banned = ['Team member', 'Team decision', 'Rima', 'Abdulmajeed', 'Al-Jabbari', 'Al-Rubai', 'SAR', 'riyal', '11,450,000', '11.45',
              'piloted the', 'partnered with', 'Partnered with', 'reached', 'generated revenue', 'attendees']
    found = [b for b in banned if b in text]
    check(T('no team attribution, names from the source credits slide, currency or impact claims'), not found, str(found))
    need = ['Sole concept originator and developer', 'Independent project', 'Concept only. Not delivered or funded.',
            'Original — 2025 independent proposal by Retaj', 'Designed — 2026 proposed extension', 'Not yet tested — pilot, partners, impact',
            'not piloted', 'Quotation pending', 'theoretical maximum', 'No craft truck was deployed']
    missing = [n for n in need if n not in html_src]
    check(T('authorship, status microcopy and all three statement layers are present'), not missing, str(missing))
    docs = re.findall(r'href="([^"]*docs/hirfatna/[^"]+\.pdf)"', html_src)
    check(T('three PDF download links on the page'), len(docs) == 3 and all('download' in html_src.split(d)[1][:40] for d in docs), str(docs))
    ok = []
    for d in docs:
        url = BASE + 'work/hirfatna/' + d
        with urllib.request.urlopen(url) as r:
            body = r.read()
            src = os.path.join(ROOT, 'public', 'docs', 'hirfatna', os.path.basename(d))
            ok.append(r.status == 200 and body[:5] == b'%PDF-' and body == open(src, 'rb').read() and 'pdf' in r.headers.get('Content-Type', ''))
    check(T('each PDF is served over HTTP (200, application/pdf, byte-identical to the supplied file)'), ok == [True, True, True], str(ok))
    check(T('no image derived from the source deck is published (protects the credits slide)'), not [f for f in os.listdir(os.path.join(DIST, 'img')) if 'hirfatna' in f.lower()])
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}); pg = await ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(BASE + 'work/hirfatna/index.html')
    n = await pg.evaluate("document.querySelectorAll('[data-cal]').length")
    check(T('2025 calendar has exactly ten proposal entries (no April; July–August combined)'), n == 10, str(n))
    await pg.focus('#cal-tab-1'); await pg.keyboard.press('ArrowRight')
    st = await pg.evaluate("[document.activeElement.id, document.querySelector('#cal-2').classList.contains('is-active')]")
    check(T('calendar tabs are keyboard operable'), st == ['cal-tab-2', True], str(st))
    st = await pg.evaluate("[document.querySelectorAll('.hroute__step').length, document.querySelectorAll('.runshow tbody tr').length, document.querySelectorAll('.hops__dec li').length, document.querySelectorAll('.hbudget__q').length]")
    check(T('route (5 moments), run of show (7 rows), 3 live decisions, 7 cost lines all quotation pending'), st == [5, 7, 3, 7], str(st))
    t = await pg.title(); dsc = await pg.get_attribute('meta[name=description]', 'content')
    check(T('title and meta description reflect an independent, undelivered concept'), t.startswith('Hirfatna') and 'independently developed' in dsc and 'not delivered' in dsc, f'{t} | {dsc}')
    check(T('no page errors'), not errs, str(errs))
    await ctx.close()
    for w in [375, 768, 1440]:
        ctx = await browser.new_context(viewport={'width': w, 'height': 900}); pg = await ctx.new_page()
        await pg.goto(BASE + 'work/hirfatna/index.html')
        st = await pg.evaluate("""(()=>{const sw=document.documentElement.scrollWidth-document.documentElement.clientWidth; const clipped=[...document.querySelectorAll('h1,h2,h3,.hdocs__a,.runshow,.hbudget')].filter(e=>{const r=e.getBoundingClientRect(); return r.right>innerWidth+1||r.left<-1}).length; return [sw, clipped]})()""")
        check(T(f'{w}px: no horizontal overflow or clipped headings/tables/downloads'), st == [0, 0], str(st))
        await ctx.close()

async def sadu_tests(browser):
    """Sadu in Motion V7: original independent concept vs The Missing Thread (proposed 2026); no invented outcomes; real PDFs."""
    import urllib.request, subprocess
    T = lambda x: f'sadu: {x}'
    route = 'work/sadu-in-motion/'
    src = open(os.path.join(DIST, route, 'index.html'), encoding='utf8').read()
    art = src[src.index('<article'):src.index('<nav class="nextx"')]
    text = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', art)))
    banned = ['Qiddiya', 'Qormuz', '2024', '2023', 'partnered with', 'in partnership with', 'in collaboration with', 'was tested', 'were tested',
              'visitors said', 'participants said', 'attendees', 'sold out', 'launched', 'exhibited at', 'ocean', 'clean-up', 'cleanup', 'logo',
              'symbolises', 'symbolizes', 'represents protection', 'represents the desert']
    found = [b for b in banned if b.lower() in text.lower()]
    counts = re.findall(r'\b\d+\s+(?:attendees|participants|visitors|guests|weavers|artisans)\b', text)
    check(T('no brand, partner, invented year, attendance, testing result or motif meaning'), not found and not counts, str((found, counts)))
    check(T('no photographs, moodboard or deck images on the page'), '<img' not in art)
    need = ['Independent design concept · Cultural programme extension', 'Original independent concept · date unconfirmed', 'Proposed 2026 extension — not delivered',
            'Not an Al Sadu motif.', 'Independent — no collaborator, brand or partner', 'not a usability-tested visitor installation',
            'intentionally empty until a real person has agreed to participate', 'Explicitly not Al Sadu training.', 'No data', 'Not tested', 'No practitioner engaged',
            'None has taken place']
    missing = [n for n in need if n not in text]
    check(T('original vs proposed labels, empty practitioner frame and not-measured statuses present'), not missing, str(missing))
    plate = src[src.index('class="plate-label"'):src.index('</dl>', src.index('class="plate-label"'))]
    check(T('project record omits a Year row (original date unconfirmed)'), '<dt>Year</dt>' not in plate and 'Independent Concept' in plate and 'Proposed Extension' in plate)
    check(T('exactly five concept categories, each disclaimed as concept only'), len(re.findall(r'class="objwall__i"', art)) == 5 and 'protective-equipment certification' in text)
    sys.path.insert(0, ROOT)
    names = [n for n in ['The Object Plinth', 'The Thread Table', 'The Practitioner Panel', "The Makers' Bench", 'The Collective Weave', 'Exit Card']]
    page_names = [html.unescape(re.sub(r'<[^>]+>', '', x)).strip() for x in re.findall(r'class="stmap__t">(.*?)<span class="stmap__opt|class="stmap__t">(.*?)</', art) for x in x if x]
    lab = open(os.path.join(DIST, 'lab', 'index.html'), encoding='utf8').read()
    lab_t = html.unescape(lab)
    lab_pos = [lab_t.find(n, lab_t.find('data-journey-map')) for n in names]
    check(T('six stations keep their names and order on the case page and in the Lab journey map'), [p.strip() for p in page_names] == names and all(p > 0 for p in lab_pos) and lab_pos == sorted(lab_pos), str((page_names, lab_pos)))
    check(T('stations 04 and 05 are marked optional'), art.count('class="stmap__st is-optional"') == 2)
    check(T('four Lab frames A–D summarised on the page, linking into the existing Lab (no second Lab)'), len(re.findall(r'class="frames4__i[" ]', art)) == 4 and 'lab/index.html#experience' in art and not os.path.exists(os.path.join(DIST, 'work', 'sadu-in-motion', 'lab')))
    ext = re.findall(r'href="(https://ich\.unesco\.org[^"]+)"[^>]*>', art)
    check(T('UNESCO sources are external links labelled as references, not partners'), len(ext) >= 3 and 'cited as references, not partners or endorsements' in text, str(ext))
    check(T('Lab keeps the Standard / Busy-day toggle'), 'name="ops-mode" value="standard"' in lab and 'name="ops-mode" value="busy"' in lab)
    links = re.findall(r'href="([^"]*docs/sadu-in-motion/([^"]+\.pdf))"[^>]*download="([^"]+)"', src)
    check(T('three PDF download links with correct filenames'), len(links) == 3 and all(a[1] == a[2] for a in links), str(links))
    res = []
    for href, fn, _ in links:
        with urllib.request.urlopen(BASE + route + href) as r:
            body = r.read(); orig = open(os.path.join(ROOT, 'public', 'docs', 'sadu-in-motion', fn), 'rb').read()
            pages = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', os.path.join(ROOT, 'public', 'docs', 'sadu-in-motion', fn)], capture_output=True, text=True).stdout).group(1))
            card = src[src.index(fn):src.index('</a>', src.index(fn))]
            lab_i = lab.index(fn); lab_card = lab[lab_i:lab.index('</li>', lab_i)]
            label = f'{pages} pages' in card and f'{round(len(orig) / 1000)} KB' in card and f'{pages} pages' in lab_card and f'{round(len(orig) / 1000)} KB' in lab_card
            res.append(r.status == 200 and 'pdf' in r.headers.get('Content-Type', '') and body == orig and label)
    check(T('each PDF returns 200 application/pdf, byte-matches the package file, and page + Lab state the true page count and size'), res == [True, True, True], str(res))
    home = open(os.path.join(DIST, 'index.html'), encoding='utf8').read()
    rows = re.findall(r'<li class="ix__row".*?</li>', home, re.S)
    sr = next(r for r in rows if 'sadu-in-motion/' in r)
    check(T('home index: Sadu shown as independent concept + proposed extension, not delivered'), 'light--independent' in sr and 'light--proposed' in sr and 'light--delivered' not in sr)
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}); pg = await ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(BASE + route + 'index.html')
    st = await pg.evaluate("[document.querySelectorAll('h1').length, document.title, document.querySelector('meta[name=description]').content]")
    check(T('one h1; title names The Missing Thread'), st[0] == 1 and 'The Missing Thread' in st[1], str(st))
    await pg.focus('.wdocs__a'); o1 = await pg.evaluate("getComputedStyle(document.activeElement).outlineStyle")
    await pg.focus('.wa-hero__cta'); o2 = await pg.evaluate("getComputedStyle(document.activeElement).outlineStyle")
    check(T('hero CTA and downloads show a visible keyboard focus outline'), o1 not in ('none', '') and o2 not in ('none', ''), f'{o1} {o2}')
    check(T('no page errors'), not errs, str(errs))
    await ctx.close()
    for wdt in [375, 768, 1440]:
        ctx = await browser.new_context(viewport={'width': wdt, 'height': 900}); pg = await ctx.new_page()
        await pg.goto(BASE + route + 'index.html')
        st = await pg.evaluate("""(()=>{const sw=document.documentElement.scrollWidth-document.documentElement.clientWidth; const clipped=[...document.querySelectorAll('h1,h2,h3,.wdocs__a,.objwall__i,.stmap__st,.frames4__i,.sledger,.smeasures,.threads3__i')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && (r.right>innerWidth+1||r.left<-1)}).length; const order=['.wa-hero','.plate-label','#object','#limit','#heritage','#missing-thread','#programme','#backstage','#verify','#success','#documents','#reflection'].map(q=>document.querySelector(q).getBoundingClientRect().top+scrollY); return [sw, clipped, order.every((v,i,a)=>!i||v>a[i-1])]})()""")
        check(T(f'{wdt}px: no overflow or clipping; reading order follows the package section order'), st == [0, 0, True], str(st))
        await ctx.close()

async def main():
    static_checks()
    httpd = serve()
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        await home_tests(browser)
        await hirfatna_tests(browser)
        await workshop_tests(browser)
        await sadu_tests(browser)
        await lab_tests(browser, 'en')
        await sweep(browser)
        await browser.close()
    httpd.shutdown()
    passed = sum(r['pass'] for r in results)
    print(f'\n{passed}/{len(results)} checks passed')
    json.dump({'passed': passed, 'total': len(results), 'results': results}, open(os.path.join(ROOT, 'tests', 'results.json'), 'w'), indent=1, ensure_ascii=False)
    sys.exit(0 if passed == len(results) else 1)

asyncio.run(main())
