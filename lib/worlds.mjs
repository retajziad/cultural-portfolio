// Per-project art direction: a hero composition and a small "plate" for indexes.
// Every drawing here is new portfolio artwork (abstract SVG). Project evidence (renders, mockups,
// field photographs) is only ever shown through ctx.img and always captioned as such.
import * as C from '../content/index.mjs';

const r1 = (n) => Math.round(n * 10) / 10;
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ---------------------------------------------------------------- small plates (index previews)
export function plate(world, p, ctx) {
  switch (world) {
    case 'broadsheet':
      return `<svg viewBox="0 0 400 500" aria-hidden="true" focusable="false"><rect width="400" height="500" fill="#EDEBE4"/>
        ${Array.from({ length: 9 }, (_, i) => `<rect x="36" y="${70 + i * 40}" width="${[328, 300, 328, 210, 328, 280, 328, 160, 250][i]}" height="${i < 3 ? 26 : 8}" fill="#1D2650" opacity="${i < 3 ? 1 : .35}"/>`).join('')}
        <circle cx="350" cy="44" r="9" fill="var(--signal)"/></svg>`;
    case 'season': {
      const on = new Set(); C.hirfatnaCalendar.forEach(c => { on.add(c.m); if (c.m === 7) on.add(8); });
      return `<svg viewBox="0 0 400 500" aria-hidden="true" focusable="false"><rect width="400" height="500" fill="#F1EEE6"/>
        ${months.map((m, i) => `<rect x="${i * 33.3 + 1}" y="0" width="31.3" height="500" fill="${on.has(i + 1) ? ['#8E2A22', '#22306B', '#D99A2B'][i % 3] : '#E2DDD2'}"/>`).join('')}</svg>`;
    }
    case 'warp': return warpArt(400, 500, true);
    case 'route': return routeArt(true);
    case 'shelf': return `<div class="plate-shelf">${C.thamratnaMatrix.slice(0, 4).map(r => ctx.img(r.img, '', { sizes: '120px' })).join('')}</div>`;
    case 'vitrine': return ctx.img('amad-irth', '', { sizes: '(min-width: 900px) 30vw, 60vw' });
    case 'survey': return ctx.img('qans-field', '', { sizes: '(min-width: 900px) 30vw, 60vw' });
    case 'stage':
      return `<svg viewBox="0 0 400 500" aria-hidden="true" focusable="false"><defs><radialGradient id="pl-spot" cx="50%" cy="58%" r="45%"><stop offset="0" stop-color="#F4E6D8" stop-opacity=".9"/><stop offset="1" stop-color="#2A0E14" stop-opacity="0"/></radialGradient></defs><rect width="400" height="500" fill="#1C0A0F"/><ellipse cx="200" cy="330" rx="170" ry="120" fill="url(#pl-spot)"/><rect x="0" y="400" width="400" height="2" fill="#F4E6D8" opacity=".5"/></svg>`;
    case 'frame': return ctx.img('mishkah-workflow', '', { sizes: '(min-width: 900px) 30vw, 60vw' });
    case 'sky': return skyArt(true);
    default: return '';
  }
}

// ---------------------------------------------------------------- reusable drawings
function warpArt(w, h, small) {
  // Abstract warp and weft in the original deck palette. Deliberately NOT a traditional Al Sadu motif:
  // straight threads only, no diamonds, chevrons or symbols that could be mistaken for the craft.
  const pal = C.saduPalette;
  const n = small ? 14 : 30;
  let s = '';
  for (let i = 0; i < n; i++) s += `<rect x="${r1(i * w / n)}" y="0" width="${r1(w / n - 2)}" height="${h}" fill="${pal[i % pal.length]}"/>`;
  const y = h * 0.56, bh = small ? 60 : 120;
  let weft = '';
  const lines = small ? 5 : 9;
  for (let k = 0; k < lines; k++) weft += `<line x1="-60" y1="${r1(y - bh / 2 + (k + 0.5) * bh / lines)}" x2="${w + 60}" y2="${r1(y - bh / 2 + (k + 0.5) * bh / lines)}" stroke="#EFE6D6" stroke-width="${k % 2 ? 1 : 3}" stroke-dasharray="${k % 2 ? '2 10' : '40 16'}"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${s}<rect x="0" y="${y - bh / 2}" width="${w}" height="${bh}" fill="#1E101E"/><g class="warp-weft">${weft}</g></svg>`;
}

function routeArt(small) {
  const d = 'M70 440 C 160 420, 150 330, 230 300 S 380 300, 400 230 S 520 120, 640 90';
  const stops = [[150, 380], [262, 296], [404, 226], [520, 128]];
  return `<svg viewBox="0 0 720 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="720" height="500" fill="#0F2A2C"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M0 ${60 + i * 42} Q 360 ${30 + i * 42} 720 ${70 + i * 42}" fill="none" stroke="#C9D6B8" stroke-opacity=".08"/>`).join('')}
    <path class="route-path" d="${d}" fill="none" stroke="#C9D6B8" stroke-width="${small ? 3 : 2}" stroke-linecap="round" pathLength="1"/>
    ${stops.map(([x, y], i) => `<circle class="route-stop" style="--i:${i}" cx="${x}" cy="${y}" r="${small ? 9 : 7}" fill="#0F2A2C" stroke="var(--signal)" stroke-width="3"/>`).join('')}
    <circle cx="70" cy="440" r="${small ? 14 : 10}" fill="#C9D6B8"/>
    <rect x="626" y="76" width="28" height="28" fill="none" stroke="#C9D6B8" stroke-width="2"/>
    ${small ? '' : `<text x="92" y="470" class="route-label">Al-Faw · Wadi ad-Dawasir</text><text x="560" y="64" class="route-label">Misk City</text>`}
  </svg>`;
}

function skyArt(small) {
  const S = C.starryStars;
  let field = '';
  // a deterministic faint star field (no randomness between builds)
  for (let i = 0; i < (small ? 70 : 220); i++) {
    const x = (i * 97.13) % 100, y = (i * 61.7 + (i % 7) * 13) % 100, r = ((i * 31) % 10) / 10 * 0.9 + 0.3;
    field += `<circle cx="${r1(x * 10)}" cy="${r1(y * 6.25)}" r="${r1(r)}" fill="#E9E4F0" opacity="${r1(0.25 + (i % 5) * 0.1)}"/>`;
  }
  const yy = (y) => small ? y * 6.25 : 40 + y * 3.9;
  const named = S.map((s, i) => `<g class="sky-star" style="--i:${i}"><circle cx="${s.x * 10}" cy="${yy(s.y)}" r="${s.r * (small ? 2.4 : 1.8)}" fill="#F4EFE3"/>${s.cluster ? [[-12, -8], [10, -12], [14, 6], [-8, 12], [2, 16]].map(([dx, dy]) => `<circle cx="${s.x * 10 + dx}" cy="${yy(s.y) + dy}" r="1.6" fill="#F4EFE3"/>`).join('') : ''}${small ? '' : `<text x="${s.x * 10 + 16}" y="${yy(s.y) + 5}" class="sky-name">${s.en}</text><text x="${s.x * 10 + 16}" y="${yy(s.y) + 21}" class="sky-note">${s.note}</text>`}</g>`).join('');
  return `<svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="1000" height="625" fill="#05060C"/>${field}${named}</svg>`;
}

/** Star trails around the pole — the home hero. A long exposure, literally. */
export function trails() {
  const cx = 1180, cy = 120;
  let s = '';
  for (let i = 0; i < 46; i++) {
    const r = 60 + i * 26 + (i % 3) * 5;
    const a0 = (i * 47) % 360, len = 28 + (i * 13) % 70;
    const rad = (a) => (a * Math.PI) / 180;
    const x0 = cx + r * Math.cos(rad(a0)), y0 = cy + r * Math.sin(rad(a0));
    const x1 = cx + r * Math.cos(rad(a0 + len)), y1 = cy + r * Math.sin(rad(a0 + len));
    const sig = i === 7;
    s += `<path d="M${r1(x0)} ${r1(y0)} A${r} ${r} 0 0 1 ${r1(x1)} ${r1(y1)}" class="trail${sig ? ' trail--signal' : ''}" style="--d:${(i % 9) * 0.12}s" pathLength="1"/>`;
  }
  return `<svg class="trails" viewBox="0 0 1400 900" preserveAspectRatio="xMaxYMin slice" aria-hidden="true" focusable="false"><g class="trails__rot" style="transform-origin:${cx}px ${cy}px">${s}<circle cx="${cx}" cy="${cy}" r="3" class="trails__pole"/></g></svg>`;
}

// ---------------------------------------------------------------- case heroes
// Each returns the inner HTML of <header class="w-hero">. ctx: { img, T, esc }.
export function hero(world, p, ctx, X) {
  const T = ctx.T;
  const title = `<h1 id="case-title" class="w-title">${T(p.name)}</h1>`;
  const sub = `<p class="w-sub">${T(p.subname)}</p>`;
  const head = `<p class="w-headline">${T(p.headline)}</p>`;
  switch (world) {
    case 'broadsheet': {
      // The delivered workshop: the title is the event. No photographs exist, so type carries the page.
      const words = p.headline.split(' ');
      return `<div class="bs-hero">
        <div class="bs-hero__mast"><span>Exposure ${X.n} · ${T(p.subname)}</span><span>Beit Al Thaqafa / Al Jouf, Saudi Arabia</span></div>
        <h1 id="case-title" class="bs-hero__set"><span class="sr-only">${T(p.name)}: </span>${words.map((w, i) => `<span class="bs-w" style="--i:${i}">${T(w)}</span>`).join(' ')}</h1>
        <p class="bs-hero__sub">${T(p.heroSub || '')}</p>
        <dl class="bs-hero__slip">
          <div><dt>Role</dt><dd>Research · Cultural Content Development · Workshop Facilitation</dd></div>
          <div><dt>Status</dt><dd><span class="light light--delivered"><span class="light__g" aria-hidden="true"></span><span class="light__l">Delivered</span></span> ${T(p.statusLine || '')}</dd></div>
        </dl>
      </div>`;
    }
    case 'season': {
      const byM = {}; C.hirfatnaCalendar.forEach(c => { byM[c.m] = c; if (c.m === 7) byM[8] = { ...c, cont: true }; });
      return `<div class="se-hero">
        <ol class="se-wall" aria-hidden="true">${months.map((m, i) => { const c = byM[i + 1]; return `<li class="${c ? 'is-on' : ''}" style="--i:${i}"><span class="se-m">${m}</span>${c ? `<span class="se-s">${c.cont ? '↳ ' : ''}${T(C.hirfatnaSectors[c.sector])}</span>` : ''}</li>`; }).join('')}</ol>
        <p class="se-hero__key" aria-hidden="true">2025 proposal calendar · not implemented</p>
        <div class="se-hero__text">${sub}${title}${head}
          ${p.tagline ? `<p class="se-hero__tag">${T(p.tagline)}</p>` : ''}
          ${p.intro ? `<p class="se-hero__intro">${T(p.intro)}</p>` : ''}
          ${p.statusLine ? `<p class="se-hero__status"><span class="light light--competition"><span class="light__g" aria-hidden="true"></span><span class="light__l">Concept</span></span><span class="light light--proposed"><span class="light__g" aria-hidden="true"></span><span class="light__l">Proposed</span></span> <strong>${T(p.statusLine)}</strong></p>` : ''}
        </div>
      </div>`;
    }
    case 'warp': {
      const lab = ctx.href(ctx.route, 0, 'lab', 0, '#experience');
      return `<div class="wa-hero">
        <div class="wa-hero__art">${warpArt(900, 1000, false)}<p class="wa-hero__artcap">Portfolio interpretation, 2026 — abstract threads in the original deck palette. Not an Al Sadu motif.</p></div>
        <div class="wa-hero__text">${sub}
          <h1 id="case-title" class="wa-hero__shout"><span class="sr-only">${T(p.name)}: </span><span>One craft.</span> <span>Many arenas.</span></h1>
          <p class="wa-hero__deck">${T(p.deck || '')}</p>
          <dl class="wa-hero__meta">
            <div><dt>My role</dt><dd>${T(p.meta.role)}</dd></div>
            <div><dt>Status</dt><dd><span class="wa-cap"><span class="light light--independent"><span class="light__g" aria-hidden="true"></span><span class="light__l">Original concept</span></span><span class="light light--proposed"><span class="light__g" aria-hidden="true"></span><span class="light__l">Proposed 2026 extension</span></span></span> ${T(p.statusLine || '')}</dd></div>
          </dl>
          <p class="wa-hero__cta"><a class="btn btn--signal" href="${lab}">Experience The Missing Thread</a></p>
        </div>
        <div class="wa-ticker" aria-hidden="true"><div>${Array.from({ length: 4 }, () => ['Five concept categories', 'Football', 'Equestrian helmet', 'Boxing glove', 'Padel equipment', 'Sports bag'].map(o => `<span>${o}</span>`).join('')).join('')}</div></div>
      </div>`;
    }
    case 'route':
      return `<div class="ro-hero">
        <div class="ro-hero__art">${routeArt(false)}</div>
        <div class="ro-hero__text">${sub}${title}${head}</div>
      </div>`;
    case 'shelf':
      return `<div class="sh-hero">
        <div class="sh-hero__text">${sub}${title}${head}</div>
        <ul class="sh-hero__grid">${C.thamratnaMatrix.map((r, i) => `<li style="--i:${i}"><figure>${ctx.img(r.img, r.product, { sizes: '(min-width: 900px) 22vw, 45vw', eager: i < 2 })}<figcaption><span>${T(r.region)}</span>${T(r.product)}</figcaption></figure></li>`).join('')}</ul>
        <p class="sh-hero__cap">Product concept mockups by the Thamratna team, from the hackathon deck. Not manufactured.</p>
      </div>`;
    case 'vitrine':
      return `<div class="vi-hero">
        <p class="vi-hero__word" aria-hidden="true">AMAD</p>
        <figure class="vi-hero__case">${ctx.img('amad-irth', 'Concept render of the Irth necklace', { eager: true, sizes: '(min-width: 900px) 50vw, 100vw' })}
          <figcaption class="vi-label"><strong>Irth</strong> — necklace<br>Concept render · Team AMAD<br><span>Not a manufactured piece</span></figcaption></figure>
        <div class="vi-hero__text">${sub}${title}${head}</div>
      </div>`;
    case 'survey':
      return `<div class="su-hero">
        <div class="su-hero__text"><p class="su-tag">Sheet ${X.n} · Earthen wall survey</p>${title}${head}${sub}</div>
        <figure class="su-hero__fig"><span class="su-tick su-tick--tl"></span><span class="su-tick su-tick--tr"></span><span class="su-tick su-tick--bl"></span><span class="su-tick su-tick--br"></span>
          ${ctx.img('qans-field', 'Team QANS field visit photograph of earthen walls', { eager: true, sizes: '(min-width: 900px) 55vw, 100vw' })}
          <figcaption>Fig. A — Field visit photograph from the QANS team deck.</figcaption></figure>
      </div>`;
    case 'stage':
      return `<div class="st-hero" data-spot>
        <div class="st-hero__text">${sub}${title}${head}</div>
        <div class="st-floor" aria-hidden="true"></div>
      </div>`;
    case 'frame':
      return `<div class="fr-hero">
        <div class="fr-hero__bars" aria-hidden="true"><span>REC</span><span data-tc>00:00:00:00</span></div>
        <div class="fr-hero__text">${sub}${title}${head}</div>
        <figure class="fr-hero__fig">${ctx.img('mishkah-workflow', 'Mishkah product visual: a tablet on set showing scene analysis', { eager: true, sizes: '100vw' })}<figcaption>Product visual from the Mishkah company profile.</figcaption></figure>
      </div>`;
    case 'sky':
      return `<div class="sk-hero">
        <div class="sk-hero__art">${skyArt(false)}</div>
        <div class="sk-hero__text">${sub}${title}${head}</div>
        <p class="sk-hero__cap">Star map drawn for this portfolio from the star names in the original deck. Positions are compositional, not astronomical.</p>
      </div>`;
    default: return `${title}${head}`;
  }
}
