// Static site generator — zero dependencies. `node build.mjs` → ./dist
// English-only. `PREVIEW=1 node build.mjs` writes explicit index.html links (for file/preview hosting).
// `SITE_URL=https://example.com node build.mjs` adds canonical/OG URLs and a sitemap.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from './content/index.mjs';
import { EXPOSURE, LIGHT, CONCEPT } from './content/worlds.mjs';
import { renderModule } from './lib/modules.mjs';
import { renderLab } from './lib/lab.mjs';
import { hero, plate, trails } from './lib/worlds.mjs';
import { LAB } from './content/lab.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'dist');
const PREVIEW = process.env.PREVIEW === '1';
const IMAGES = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/images.json'), 'utf8'));
const { projects, STATUS, TAGS, STRANDS, UI, HOME, APPROACH, ABOUT, ARCHIVE, SITE } = C;
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');
// Downloadable documents: size and page count are read from the files themselves, never typed by hand.
for (const D of [C.workshopDocs, C.saduDocs]) for (const d of D.items) {
  const buf = fs.readFileSync(path.join(ROOT, 'public', D.dir, d.file));
  d.bytes = buf.length;
  d.pages = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (!d.pages) throw new Error('Could not count pages in ' + d.file);
}

// ---------- helpers ----------
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const t = (o) => (o == null ? '' : String(o));
const T = (o) => esc(t(o));
const num = (n) => String(n);

const fileFor = (route) => path.posix.join(route, 'index.html');
/** relative href between two routes. Signature keeps (from, _, to, _, hash) for the shared renderers. */
function href(fromRoute, _l, toRoute, _l2, hash = '') {
  const fromDir = path.posix.dirname(fileFor(fromRoute));
  let rel = path.posix.relative(fromDir, fileFor(toRoute));
  if (!PREVIEW) rel = rel.replace(/index\.html$/, '') || './';
  if (rel === '') rel = './';
  return rel + hash;
}
const go = (from, to, hash) => href(from, 0, to, 0, hash);
const asset = (fromRoute, p) => path.posix.relative(path.posix.dirname(fileFor(fromRoute)), p);
const BASE_PATH = SITE_URL ? new URL(SITE_URL).pathname.replace(/\/$/, '') : ''; // e.g. /cultural-portfolio on a GitHub Pages project site
const absUrl = (route) => SITE_URL + '/' + (route ? route + '/' : '');

function img(ctx, key, alt, { sizes = '(min-width: 1100px) 60vw, 100vw', cls = '', eager = false } = {}) {
  const m = IMAGES[key];
  if (!m) throw new Error('Missing image ' + key);
  const a = (p) => asset(ctx.route, p);
  return `<img${cls ? ` class="${cls}"` : ''} src="${a(`img/${key}.webp`)}" srcset="${a(`img/${key}-800.webp`)} 800w, ${a(`img/${key}.webp`)} ${m.w}w" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${T(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
const ctxFor = (route) => { const ctx = { lang: 'en', route }; ctx.img = (k, alt, o) => img(ctx, k, alt, o); ctx.T = T; ctx.t = t; ctx.esc = esc; ctx.num = num; ctx.href = href; ctx.asset = (p) => asset(route, p); return ctx; };

/** Status as a state of light: glyph + label. */
const light = (key, { note = false } = {}) => `<span class="light light--${key}"><span class="light__g" aria-hidden="true"></span><span class="light__l">${T(STATUS[key].label)}</span>${note ? `<span class="light__n">${T(LIGHT[key])}</span>` : ''}</span>`;
const lights = (p) => light(p.status) + (p.statusExtra ? light(p.statusExtra) : '');
const exposureLine = (x) => `<p class="xline"><span class="xline__src"><span class="xline__k">Source</span>${T(x.source)}</span><span class="xline__ray" aria-hidden="true"></span><span class="xline__sig"><span class="xline__k">Made</span>${T(x.signal)}</span></p>`;

// ---------- layout ----------
const NAV = [['lab', 'Lab'], ['work', 'Work'], ['approach', 'Approach'], ['about', 'About']];
function layout(ctx, { title, description, body, bodyClass = '', ogImage, style = '', css = [], js = [], theme = '#0B0C0E' }) {
  const { route } = ctx;
  const fullTitle = title ? `${title} — ${SITE.person}` : `${SITE.person} — Cultural concepts, programmes & experiences`;
  const og = ogImage ? SITE_URL + '/img/' + ogImage + '.webp' : SITE_URL + '/img/og-default.jpg';
  const isActive = (r) => route === r || (r === 'work' && route.startsWith('work/'));
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${SITE_URL && route !== '404' ? `<link rel="canonical" href="${absUrl(route)}">
<meta property="og:url" content="${absUrl(route)}">
<meta property="og:image" content="${og}">\n` : ''}${route === '404' ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${theme}">
<link rel="icon" href="${asset(route, 'assets/favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${asset(route, 'fonts/roboto-var.woff')}" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${asset(route, 'assets/site.css')}">${css.map(c => `\n<link rel="stylesheet" href="${asset(route, c)}">`).join('')}
<script>document.documentElement.classList.replace('no-js','js')</script>
${style}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
<header class="hd" data-header>
  <a class="hd__mark" href="${go(route, '')}" aria-label="${SITE.person} — home"><span class="hd__dot" aria-hidden="true"></span>${SITE.person}</a>
  <nav class="hd__nav" aria-label="Primary" id="site-nav">
    <ul>${NAV.map(([r, l]) => `<li${r === 'lab' ? ' class="hd__lab"' : ''}><a href="${go(route, r)}"${isActive(r) ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}
      <li><a href="${go(route, 'about', '#contact')}">Contact</a></li></ul>
  </nav>
  <button class="hd__menu" type="button" aria-expanded="false" aria-controls="site-nav" data-menu><span data-open="Menu" data-close="Close">Menu</span></button>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="ft">
  <div class="ft__big"><a href="mailto:${SITE.email}">${SITE.email}</a></div>
  <div class="ft__grid">
    <div><p class="ft__k">${SITE.person}</p><p>${T(SITE.location)}</p></div>
    <nav aria-label="Footer"><p class="ft__k">Index</p><ul>${[['', 'Home'], ['lab', 'Lab'], ['work', 'Work'], ['approach', 'Approach'], ['about', 'About'], ['archive', 'Archive']].map(([r, l]) => `<li><a href="${go(route, r)}">${l}</a></li>`).join('')}</ul></nav>
    <div class="ft__legend"><p class="ft__k">How to read the light</p><ul>${Object.keys(LIGHT).map(k => `<li>${light(k)}</li>`).join('')}</ul></div>
    <div><p class="ft__k">Integrity</p><p>${T(UI.footerNote)}</p><p class="ft__small">${T(UI.rights)}</p></div>
  </div>
</footer>
<script src="${asset(route, 'assets/site.js')}" defer></script>${js.map(j => `\n<script src="${asset(route, j)}" defer></script>`).join('')}
</body>
</html>`;
}

// ---------- block renderer ----------
function renderBlock(ctx, b, p) {
  switch (b.t) {
    case 'lead': return `<p class="b-lead">${T(b.text)}</p>`;
    case 'statement': return `<p class="b-statement">${b.lines.map((l, i) => `<span class="b-statement__l b-statement__l--${i}">${T(l)}</span>`).join(' ')}</p>`;
    case 'p': return `<p>${T(b.text)}</p>`;
    case 'caption': return `<p class="b-cap">${T(b.text)}</p>`;
    case 'list': return `<ul class="b-list">${b.items.map(i => `<li>${T(i)}</li>`).join('')}</ul>`;
    case 'note': return `<aside class="b-note b-note--${b.tone}" role="note"><p class="b-note__k">${T(UI.notes[b.tone])}</p><p>${T(b.text)}</p></aside>`;
    case 'cards': return `<ul class="b-cards">${b.items.map((c, i) => `<li><span class="b-cards__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${c.meta ? `<p class="b-cards__meta">${T(c.meta)}</p>` : ''}<h3>${T(c.title)}</h3><p>${T(c.body)}</p></li>`).join('')}</ul>`;
    case 'steps': return `<ol class="b-steps">${b.items.map((s, i) => `<li><span class="b-steps__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${T(s.title)}</h3><p>${T(s.body)}</p></li>`).join('')}</ol>`;
    case 'figure': return `<figure class="b-fig${b.wide ? ' b-fig--wide' : ''}">${img(ctx, b.src, b.alt)}<figcaption>${T(b.cap)}</figcaption></figure>`;
    case 'gallery': return `<div class="b-gallery">${b.items.map(g => `<figure>${img(ctx, g.src, g.alt, { sizes: '(min-width: 900px) 45vw, 100vw' })}<figcaption>${T(g.cap)}</figcaption></figure>`).join('')}</div>`;
    case 'facts': return `<dl class="b-facts">${b.items.map(f => `<div class="b-facts__row b-facts__row--${f.state}"><dt>${T(f.k)}</dt><dd>${T(f.v)}</dd></div>`).join('')}</dl>`;
    case 'ledger': {
      const lab = b.labels || { documented: UI.documented, proposed: UI.proposed };
      return `<div class="b-ledger"><div class="b-ledger__col b-ledger__col--doc"><h3>${T(lab.documented)}</h3><ul>${b.documented.map(i => `<li>${T(i)}</li>`).join('')}</ul></div><div class="b-ledger__col b-ledger__col--prop"><h3>${T(lab.proposed)}</h3><ul>${b.proposed.map(i => `<li>${T(i)}</li>`).join('')}</ul></div></div>`;
    }
    case 'sources': return `<div class="b-sources"><p class="b-sources__k">${T(b.label || UI.sources)}</p><ul>${b.items.map(s => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.label)}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}</ul></div>`;
    case 'cta': return `<p class="b-cta"><a class="door-link" href="${go(ctx.route, b.route)}">${T(b.text)} <span aria-hidden="true">→</span></a></p>`;
    case 'module': return `<div class="b-module b-module--${b.name}">${renderModule(b.name, ctx, p)}</div>`;
    case 'slots': return ''; // retired: no empty placeholders are shown
    default: throw new Error('Unknown block ' + b.t);
  }
}

// Statement layers — keep original work, later proposals and untested claims visually apart.
const LAYERS = { original: 'Original — 2025 independent proposal by Retaj', designed: 'Designed — 2026 proposed extension', untested: 'Not yet tested — pilot, partners, impact' };

// ---------- shared ----------
function indexRows(ctx, list, { big = true } = {}) {
  return `<ol class="ix${big ? ' ix--big' : ''}" data-index>${list.map(p => {
    const X = EXPOSURE[p.slug];
    return `<li class="ix__row" data-tags="${p.tags.join(' ')}" data-world="${X.world}">
      <a class="ix__a" href="${go(ctx.route, 'work/' + p.slug)}">
        <span class="ix__n" aria-hidden="true">${X.n}</span>
        <span class="ix__name">${T(p.name)}</span>
        <span class="ix__meta">${lights(p)}<span class="ix__year">${p.meta.year ? T(p.meta.year) : '—'}</span></span>
        <span class="ix__x">${exposureLine(X)}</span>
        <span class="ix__plate plate plate--${X.world}" aria-hidden="true">${plate(X.world, p, ctx)}</span>
      </a></li>`;
  }).join('')}</ol>`;
}

// ---------- pages ----------
function pageHome() {
  const ctx = ctxFor('');
  const words = ['Heritage', 'is light', 'still', 'arriving'];
  const body = `
<section class="hx" aria-labelledby="hx-title" data-hx>
  ${trails()}
  <div class="hx__inner">
    <p class="hx__who">${SITE.person}<span> — cultural concepts, programmes &amp; experiences</span></p>
    <h1 id="hx-title" class="hx__title">${words.map((w, i) => `<span class="hx__w" style="--i:${i}">${w}</span>`).join(' ')}<span class="sr-only">.</span></h1>
    <div class="hx__side">
    <p class="hx__lede">I design cultural concepts, programmes and experiences that bring Saudi heritage into the present — and I keep every claim on the record.</p>
    <div class="hx__acts">
      <a class="btn btn--signal" href="${go('', 'lab')}">Enter the Cultural Programme Lab</a>
      <a class="btn btn--ghost" href="#exposures">See the work</a>
    </div>
    </div>
  </div>
  <div class="hx__foot">
    <a class="hx__proof" href="${go('', 'work/beit-al-thaqafa-saudi-fashion')}">${light('delivered')}<span>Saudi Fashion Workshop — Beit Al Thaqafa, Al Jouf</span></a>
    <a class="hx__proof" href="${go('', 'work/hirfatna')}">${light('proposed')}<span>Featured proposal — Hirfatna: craft programme (2025) · studio (2026)</span></a>
    <p class="hx__concept">Long exposure: a source from the past, and what was made of it now.</p>
  </div>
</section>

<section class="door" aria-labelledby="door-title">
  <div class="door__head">
    <p class="kicker">The Cultural Programme Lab</p>
    <h2 id="door-title" class="door__title">One proposal,<br>three rooms.</h2>
    <p class="door__body">${T(HOME.labBand.body)}</p>
    <p>${light('proposed', { note: true })}</p>
  </div>
  <ol class="door__rooms">${HOME.labBand.views.map((v, i) => `<li><a class="room" href="${go('', 'lab', '#' + v.h)}" style="--i:${i}">
    <span class="room__n" aria-hidden="true">${['I', 'II', 'III'][i]}</span>
    <span class="room__t">${T(v.t)}</span><span class="room__d">${T(v.d)}</span><span class="room__enter" aria-hidden="true">Enter →</span></a></li>`).join('')}</ol>
</section>

<section class="exp" id="exposures" aria-labelledby="exp-title">
  <div class="exp__head">
    <h2 id="exp-title" class="exp__title">Ten exposures</h2>
    <p class="exp__lede">${T(CONCEPT.gloss)} Ordered from delivered work to concepts. Every entry says what it is.</p>
  </div>
  ${indexRows(ctx, projects)}
  <p class="exp__more"><a href="${go('', 'work')}">Filter the full register</a> · <a href="${go('', 'archive')}">Archive</a></p>
</section>

<section class="modes" aria-labelledby="modes-title">
  <h2 id="modes-title" class="kicker">Three ways I work with culture</h2>
  <ol class="modes__list">${['interpret', 'activate', 'connect'].map((k, i) => `<li class="mode" style="--i:${i}">
    <h3 class="mode__w">${T(STRANDS[k])}</h3>
    <p class="mode__d">${T(HOME.chapters[k].lede)}</p>
    <p class="mode__p">${projects.filter(p => p.strand === k).map(p => `<a href="${go('', 'work/' + p.slug)}">${T(p.name)}</a>`).join('<span aria-hidden="true"> / </span>')}</p>
  </li>`).join('')}</ol>
</section>

<section class="who" aria-labelledby="who-title">
  <h2 id="who-title" class="kicker">About</h2>
  <p class="who__text">${T(HOME.about)}</p>
  <p><a class="door-link" href="${go('', 'about')}">More about me <span aria-hidden="true">→</span></a></p>
</section>`;
  return layout(ctx, { title: '', description: SITE.description, body, bodyClass: 'p-home is-night' });
}

function pageWork() {
  const ctx = ctxFor('work');
  const body = `
<section class="pg-head">
  <p class="kicker">Work · register</p>
  <h1 class="pg-title">Every exposure,<br>on the record.</h1>
  <p class="pg-lede">${T(HOME.selectedLede)}</p>
</section>
<section class="register" aria-label="All work">
  <div class="filters" role="group" aria-label="${T(UI.filterLabel)}" data-filters>
    <button type="button" aria-pressed="true" data-filter="all">All <span>${projects.length}</span></button>
    ${Object.entries(TAGS).map(([k, v]) => `<button type="button" aria-pressed="false" data-filter="${k}">${T(v)} <span>${projects.filter(p => p.tags.includes(k)).length}</span></button>`).join('')}
  </div>
  <p class="filters__status" aria-live="polite" data-filter-status data-total="${projects.length}"></p>
  ${indexRows(ctx, projects, { big: false })}
  <p class="filters__empty" hidden data-empty>${T(UI.noResults)}</p>
  <p class="exp__more"><a href="${go('work', 'archive')}">${T(ARCHIVE.title)} — ${T(ARCHIVE.lede)}</a></p>
</section>`;
  return layout(ctx, { title: 'Work', description: HOME.selectedLede, body, bodyClass: 'p-work' });
}

function pageProject(p, i) {
  const route = 'work/' + p.slug;
  const ctx = ctxFor(route);
  const X = EXPOSURE[p.slug];
  const next = projects[(i + 1) % projects.length];
  const NX = EXPOSURE[next.slug];
  const M = UI.metaLabels;
  const meta = [
    [M.type, T(p.meta.type)],
    p.meta.hideYear && !p.meta.year ? null : [M.year, p.meta.year ? T(p.meta.year) : `<span class="dim">${T(UI.yearTbc)}</span>`],
    [M.status, lights(p)],
    [M.role, T(p.meta.role)],
    [M.context, T(p.meta.context)],
    p.recognition ? [M.recognition, T(p.recognition)] : null,
    p.meta.hideCollaborators && !p.meta.collaborators ? null : [M.collaborators, p.meta.collaborators ? T(p.meta.collaborators) : T(UI.solo)],
  ].filter(Boolean);
  const body = `
<div class="progress" aria-hidden="true"><span data-progress></span></div>
<article class="case w-${X.world}" aria-labelledby="case-title">
  <header class="w-hero">${hero(X.world, p, ctx, X)}</header>
  <div class="case__intro">
    <dl class="plate-label" aria-label="Project record">
      <div class="plate-label__n"><dt>Exposure</dt><dd>${X.n} / 10</dd></div>
      ${meta.map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
    <div class="case__lens">
      ${exposureLine(X)}
      <p class="case__insight">${T(p.insight)}</p>
    </div>
  </div>
  ${p.glance ? `<dl class="glance">${[['decision', UI.glance.decision], ['produced', UI.glance.produced], ['validate', UI.glance.validate]].map(([k, lab], j) => `<div class="glance__i glance__i--${k}"><dt><span aria-hidden="true">${['i', 'ii', 'iii'][j]}</span>${T(lab)}</dt><dd>${T(p.glance[k])}</dd></div>`).join('')}</dl>` : ''}
  <nav class="chapters" aria-label="${T(UI.contents)}"><ol>${p.sections.map((s, j) => `<li><a href="#${s.id}" data-toc="${s.id}"><span aria-hidden="true">${String(j + 1).padStart(2, '0')}</span>${T(s.title)}</a></li>`).join('')}</ol></nav>
  <div class="case__body">
    ${p.sections.map((s, j) => `<section class="ch ch--${j % 2 ? 'b' : 'a'}${s.layer ? ' ch--layer-' + s.layer : ''}" id="${s.id}" aria-labelledby="${s.id}-h">
      <header class="ch__head"><p class="ch__k">${T(s.kicker)}</p>${s.layer ? `<p class="hf-layer hf-layer--${s.layer}">${T(s.layerLabel || (p.layers && p.layers[s.layer]) || LAYERS[s.layer])}</p>` : ''}<h2 id="${s.id}-h" class="ch__t">${T(s.title)}</h2></header>
      <div class="ch__body">${s.blocks.map(b => renderBlock(ctx, b, p)).join('\n')}</div>
    </section>`).join('')}
  </div>
  <nav class="nextx" aria-label="Next project">
    <a href="${go(route, 'work/' + next.slug)}" rel="next">
      <span class="nextx__k">Next exposure · ${NX.n}</span>
      <span class="nextx__name">${T(next.name)}</span>
      <span class="nextx__x">${T(NX.source)} → ${T(NX.signal)}</span>
    </a>
  </nav>
</article>`;
  const dark = ['warp', 'route', 'vitrine', 'stage', 'frame', 'sky'].includes(X.world);
  return layout(ctx, { title: t(p.pageTitle || p.name), description: t(p.metaDescription || p.summary), body, bodyClass: `p-case pw-${X.world}${dark ? ' is-night' : ''}`, ogImage: p.cover.kind === 'image' ? p.cover.src : null, css: ['assets/worlds.css'], theme: dark ? '#0B0C0E' : '#F3F2EE' });
}

function pageApproach() {
  const ctx = ctxFor('approach');
  const bySlug = Object.fromEntries(projects.map(p => [p.slug, p]));
  const body = `
<section class="pg-head">
  <p class="kicker">Approach</p>
  <h1 class="pg-title">${T(APPROACH.title)}</h1>
  <p class="pg-lede">${T(APPROACH.lede)}</p>
</section>
<section class="modes modes--full" aria-label="${T(HOME.chaptersTitle)}">
  <ol class="modes__list">${['interpret', 'activate', 'connect'].map((k, i) => `<li class="mode" style="--i:${i}">
    <h2 class="mode__w">${T(STRANDS[k])}</h2>
    <p class="mode__d">${T(APPROACH.strands[k].body)}</p>
    <ul class="mode__m">${APPROACH.strands[k].methods.map(m => `<li>${T(m)}</li>`).join('')}</ul>
    <p class="mode__p">${projects.filter(p => p.strand === k).map(p => `<a href="${go('approach', 'work/' + p.slug)}">${T(p.name)}</a>`).join('<span aria-hidden="true"> / </span>')}</p>
  </li>`).join('')}</ol>
</section>
<section class="proc" aria-labelledby="proc-title">
  <h2 id="proc-title" class="kicker">${T(APPROACH.processTitle)}</h2>
  <ol class="proc__list">${APPROACH.process.map((s, i) => `<li style="--i:${i}"><span class="proc__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${T(s.title)}</h3><p>${T(s.body)}</p></li>`).join('')}</ol>
</section>
<section class="princ" aria-labelledby="princ-title">
  <h2 id="princ-title" class="princ__t">${T(APPROACH.principlesTitle)}</h2>
  <ol class="princ__list">${APPROACH.principles.map(x => `<li>${T(x)}</li>`).join('')}</ol>
</section>
<section class="evx" aria-labelledby="evx-title">
  <h2 id="evx-title" class="kicker">${T(APPROACH.evidenceTitle)}</h2>
  <p class="pg-lede">${T(APPROACH.evidenceLede)}</p>
  <ul class="evx__list">${APPROACH.evidence.map(e => { const p = bySlug[e.slug]; return `<li><a href="${go('approach', 'work/' + p.slug)}"><span class="evx__cap">${T(e.cap)}</span><span class="evx__p">${T(p.name)}</span>${light(p.status)}</a></li>`; }).join('')}</ul>
</section>`;
  return layout(ctx, { title: 'Approach', description: APPROACH.lede, body, bodyClass: 'p-approach' });
}

function pageAbout() {
  const ctx = ctxFor('about');
  const body = `
<section class="pg-head pg-head--about">
  <p class="kicker">About</p>
  <h1 class="pg-title">${T(ABOUT.title)}</h1>
  <p class="pg-lede pg-lede--big">${T(ABOUT.lede)}</p>
</section>
<section class="ab">
  <div class="ab__bio">${ABOUT.bio.map(b => `<p>${T(b)}</p>`).join('')}</div>
  <aside class="ab__side">
    <h2 class="kicker">${T(ABOUT.recognitionTitle)}</h2>
    <ul class="ab__list">${ABOUT.recognition.map(r => `<li>${T(r)}</li>`).join('')}</ul>
    <h2 class="kicker">${T(ABOUT.languagesTitle)}</h2>
    <p>${T(ABOUT.languages)}</p>
  </aside>
</section>
<section class="tl" aria-labelledby="tl-title">
  <h2 id="tl-title" class="kicker">${T(ABOUT.timelineTitle)}</h2>
  <ol class="tl__list">${ABOUT.timeline.map(e => `<li><span class="tl__y">${T(e.year)}</span><h3>${e.slug ? `<a href="${go('about', e.slug === 'archive' ? 'archive' : 'work/' + e.slug)}">${T(e.title)}</a>` : T(e.title)}</h3><p>${T(e.body)}</p></li>`).join('')}</ol>
  <p class="dim small">${T(ABOUT.timelineNote)}</p>
</section>
<section class="sk" aria-labelledby="sk-title">
  <h2 id="sk-title" class="kicker">${T(ABOUT.skillsTitle)}</h2>
  <div class="sk__grid">${ABOUT.skills.map(g => `<div><h3>${T(g.group)}</h3><ul>${g.items.map(i => `<li>${T(i)}</li>`).join('')}</ul></div>`).join('')}</div>
</section>
<section class="contact" id="contact" aria-labelledby="contact-title">
  <h2 id="contact-title" class="contact__t">${T(HOME.contactTitle)}</h2>
  <p class="contact__b">${T(ABOUT.contactBody)}</p>
  <p><a class="btn btn--signal" href="mailto:${SITE.email}">${SITE.email}</a></p>
  <p class="dim">${T(SITE.location)}</p>
</section>`;
  return layout(ctx, { title: 'About', description: ABOUT.lede, body, bodyClass: 'p-about' });
}

function pageLab() {
  const ctx = ctxFor('lab');
  const body = renderLab({ ...ctx, T, num, href, esc });
  return layout(ctx, { title: t(LAB.slugTitle), description: t(LAB.lede), body, bodyClass: 'p-lab is-night', css: ['assets/lab.css'], js: ['assets/lab.js'] });
}

function pageArchive() {
  const ctx = ctxFor('archive');
  const body = `
<section class="pg-head">
  <p class="kicker">Archive</p>
  <h1 class="pg-title">${T(ARCHIVE.title)}</h1>
  <p class="pg-lede">${T(ARCHIVE.lede)}</p>
</section>
<section class="arch">
  <ol class="arch__list">${ARCHIVE.items.map((a, i) => `<li class="arch__i${a.img ? '' : ' arch__i--text'}">
    ${a.img ? `<figure class="arch__fig">${img(ctx, a.img, a.name + ' — project visual from the team deck', { sizes: '(min-width: 900px) 34vw, 100vw' })}</figure>` : ''}
    <div class="arch__txt"><p class="arch__n">A${i + 1}</p><h2 class="arch__name">${T(a.name)}</h2>
    <p class="dim">${T(a.context)}${a.year ? ' · ' + T(a.year) : ''}</p>
    <p>${light(a.status)}</p>
    <p>${T(a.body)}</p></div>
  </li>`).join('')}</ol>
</section>`;
  return layout(ctx, { title: 'Archive', description: ARCHIVE.lede, body, bodyClass: 'p-archive' });
}

function page404() {
  const ctx = ctxFor('404');
  const body = `<section class="pg-head pg-head--404"><p class="kicker">404</p><h1 class="pg-title">No light reached this page.</h1><p class="pg-lede">${T(UI.notFound)}</p><p><a class="btn btn--signal" href="${go('404', '')}">Back to the start</a></p></section>`;
  return layout(ctx, { title: '404', description: UI.notFound, body, bodyClass: 'p-404 is-night' });
}

// ---------- write ----------
function write(rel, html) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
const routes = [];
const emit = (route, html) => { write(fileFor(route), html); routes.push(route); };
emit('', pageHome());
emit('work', pageWork());
projects.forEach((p, i) => emit('work/' + p.slug, pageProject(p, i)));
emit('lab', pageLab());
emit('approach', pageApproach());
emit('about', pageAbout());
emit('archive', pageArchive());
// 404 at root (Vercel / GitHub Pages serve /404.html for any missing path): rewrite relative URLs to absolute, under BASE_PATH.
write('404.html', page404().replace(/(href|src|srcset)="(?!https?:|mailto:|#)([^"]*)"/g, (m, a, v) => `${a}="${BASE_PATH}/${path.posix.normalize(path.posix.join('404', v)).replace(/^404\/?/, '')}"`));
copyDir(path.join(ROOT, 'public'), OUT);
copyDir(path.join(ROOT, 'assets'), path.join(OUT, 'assets'));
if (SITE_URL) write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `<url><loc>${absUrl(r)}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ''}`);
console.log(`Built ${routes.length} pages → dist/ (${PREVIEW ? 'preview links' : 'clean links'})`);
