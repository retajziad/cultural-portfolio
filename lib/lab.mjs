// Renders the Cultural Programme Lab page body. Pure HTML first (works without JS);
// assets/lab.js turns it into the three-view, stateful experience.
import { saduPalette as SADU_PALETTE, saduDocs } from '../content/projects/sadu.mjs';
const ORIGINAL_OBJECTS = ['Football', 'Equestrian helmet', 'Boxing glove', 'Padel equipment', 'Sports bags'];
import { LAB, FRAMES, LENSES, CHOICES, STATIONS, PROGRAMME as P, OPS, PILOT, CATS, CLAIMS, DECISIONS, WITHHELD, UNESCO_SADU } from '../content/lab.mjs';

const PAL = { red: '#961A2D', deep: '#1E101E', orange: '#F7934C', brown: '#60361E', sage: '#B5BDA6', wool: '#EFE6D6' };

// ---------- original SVG artwork for the four frames ----------
function band(x, y, w, h, id) {
  let s = `<g class="xp-band" clip-path="url(#${id})"><g class="xp-band__move">`;
  for (let i = -2; i < Math.ceil(w / 24) + 4; i++) {
    const bx = x + i * 24;
    s += `<path d="M${bx} ${y + h} L${bx + 12} ${y + h - 14} L${bx + 24} ${y + h} Z" fill="${PAL.red}"/>`;
    s += `<path d="M${bx} ${y} L${bx + 12} ${y + 14} L${bx + 24} ${y} Z" fill="${PAL.red}"/>`;
    s += `<path d="M${bx + 12} ${y + h / 2 - 9} L${bx + 21} ${y + h / 2} L${bx + 12} ${y + h / 2 + 9} L${bx + 3} ${y + h / 2} Z" fill="none" stroke="${PAL.wool}" stroke-width="2.5"/>`;
  }
  s += `</g></g>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${PAL.deep}" clip-path="url(#${id})"/>` + s;
}

function artA() {
  return `<svg class="xp-art" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
    <defs><clipPath id="ballA"><circle cx="200" cy="200" r="140"/></clipPath></defs>
    <circle cx="200" cy="200" r="140" fill="${PAL.wool}"/>
    <path d="M200 120 L246 154 L228 208 L172 208 L154 154 Z" fill="${PAL.deep}" opacity=".85"/>
    <path d="M200 120 L200 60 M246 154 L304 132 M228 208 L262 258 M172 208 L138 258 M154 154 L96 132" stroke="${PAL.deep}" stroke-width="2" opacity=".5"/>
    ${band(40, 222, 320, 46, 'ballA')}
    <circle cx="200" cy="200" r="140" fill="none" stroke="${PAL.wool}" stroke-width="3"/>
    <ellipse cx="200" cy="356" rx="110" ry="10" fill="#000" opacity=".25"/>
  </svg>`;
}
function artB() {
  const threads = [
    { id: 'people', d: 'M210 246 C 260 230, 300 150, 380 120', c: PAL.orange },
    { id: 'practice', d: 'M210 246 C 270 246, 320 240, 390 236', c: PAL.wool },
    { id: 'place', d: 'M210 246 C 260 270, 300 330, 380 352', c: PAL.sage },
  ];
  return `<svg class="xp-art" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
    <defs><clipPath id="ballB"><circle cx="150" cy="210" r="110"/></clipPath></defs>
    <circle cx="150" cy="210" r="110" fill="${PAL.wool}" opacity=".18"/>
    ${band(40, 224, 220, 44, 'ballB')}
    <circle cx="150" cy="210" r="110" fill="none" stroke="${PAL.wool}" stroke-width="2" opacity=".5"/>
    ${threads.map(t => `<path class="xp-thread" data-thread="${t.id}" d="${t.d}" fill="none" stroke="${t.c}" stroke-width="4" stroke-linecap="round"/>`).join('')}
  </svg>`;
}
function artC() {
  let warp = '';
  for (let i = 0; i < 14; i++) warp += `<line x1="40" y1="${120 + i * 8}" x2="360" y2="${120 + i * 8}" stroke="${PAL.wool}" stroke-width="1.5" opacity=".7"/>`;
  let woven = '';
  for (let i = 0; i < 12; i++) woven += `<rect x="${44 + i * 12}" y="118" width="6" height="110" fill="${i % 3 === 0 ? PAL.red : i % 3 === 1 ? PAL.brown : PAL.wool}" opacity=".9"/>`;
  return `<svg class="xp-art" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
    <rect x="34" y="110" width="8" height="128" fill="${PAL.sage}"/><rect x="358" y="110" width="8" height="128" fill="${PAL.sage}"/>
    ${warp}${woven}
    <circle class="xp-seat" cx="270" cy="310" r="44" fill="none" stroke="${PAL.orange}" stroke-width="2" stroke-dasharray="6 7"/>
    <path d="M250 312 h40 M270 292 v40" stroke="${PAL.orange}" stroke-width="2" opacity=".6"/>
  </svg>`;
}
function artD() {
  const ends = [[60, 80], [340, 70], [50, 330], [350, 320]];
  return `<svg class="xp-art" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
    ${ends.map(([x, y], i) => `<path class="xp-converge" d="M${x} ${y} C ${(x + 200) / 2} ${y}, 200 ${(y + 200) / 2}, 200 200" fill="none" stroke="${[PAL.orange, PAL.wool, PAL.sage, PAL.red][i]}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}
    <circle cx="200" cy="200" r="14" fill="${PAL.wool}"/><circle cx="200" cy="200" r="28" fill="none" stroke="${PAL.wool}" opacity=".4"/>
  </svg>`;
}
const ART = { A: artA, B: artB, C: artC, D: artD };

const ICON = {
  experience: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
  programme: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.6"/></svg>',
  verify: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5l2 2 3.5-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  lock: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" fill="currentColor"/><path d="M5 7V5a3 3 0 016 0v2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};

export function renderLab(ctx) {
  const { lang, T, num, href, route } = ctx;
  const L = (o) => T(o, lang);
  const n = (v) => num(v, lang);
  const fid = (id) => id;
  const src = `<a class="lab-src" href="${UNESCO_SADU.url}" target="_blank" rel="noopener"><span lang="en">UNESCO</span> · ${'current record 02158'}</a>`;
  const caseHref = href(route, lang, 'work/sadu-in-motion');
  const docLinks = (cls) => `<ul class="${cls}">${saduDocs.items.map(d => `<li><a class="link" href="${ctx.asset(saduDocs.dir + d.file)}" download="${d.file}" type="application/pdf">${L(d.title)}</a> <span class="lab-doc-meta">PDF · ${d.pages} pages · ${Math.round(d.bytes / 1000)} KB · ${L(d.status)}</span></li>`).join('')}</ul>`;

  // ----- head + switch -----
  const head = `
<section class="lab-head">
  <div class="lab-head__in">
    <p class="lab-head__k">${L(LAB.slugTitle)} · an exhibition in three rooms</p>
    <h1 class="lab-title">${L(LAB.proposal)}</h1>
    <p class="lab-lede">${L(LAB.lede)}</p>
    <p class="lab-status"><span class="light light--proposed"><span class="light__g" aria-hidden="true"></span><span class="light__l">Proposed extension</span></span> ${L(LAB.status)}</p>
  </div>
  <p class="lab-head__plinth" aria-hidden="true">Sadu<br>in<br>Motion</p>
</section>
<div class="lab-bar" data-lab-bar>
  <div class="lab-bar__inner">
    <div class="lab-switch" role="tablist" aria-label="Project views" data-switch>
      ${['experience', 'programme', 'verify'].map((v, i) => `<button type="button" role="tab" id="tab-${v}" aria-controls="${v}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-view-tab="${v}" class="lab-tab lab-tab--${v}">
        <span class="lab-tab__room" aria-hidden="true">${['I', 'II', 'III'][i]}</span><span class="lab-tab__text"><strong>${L(LAB.views[v].label)}</strong><small>${L(LAB.views[v].sub)}</small></span></button>`).join('')}
    </div>
    <div class="lab-context" data-context aria-label="${L(LAB.context.title)}" role="group">
      <ol class="lab-context__track">${FRAMES.map(f => `<li><button type="button" data-goto-frame="${f.id}" aria-label="${L(LAB.context.frame)} ${fid(f.id)}: ${L(f.title)}"><span>${fid(f.id)}</span></button></li>`).join('')}</ol>
      <p class="lab-context__line" aria-live="polite" data-context-line>${L(LAB.context.frame)} ${fid('A')} · ${L(LAB.context.stationNow)} ${n(1)} — ${L(STATIONS[0].name)}</p>
    </div>
  </div>
</div>`;

  // ----- EXPERIENCE -----
  const frame = (f, i) => {
    let inner = '';
    if (f.id === 'B') {
      inner = `<div class="lenses" data-lenses>
        <div class="lenses__btns" role="group" aria-label="${'Choose a thread'}">
          ${LENSES.map(l => `<button type="button" class="lens-btn lens-btn--${l.id}" aria-expanded="false" aria-controls="lens-${l.id}" data-lens="${l.id}"><span class="lens-btn__dot" aria-hidden="true"></span>${L(l.label)}<span class="lens-btn__seen" data-seen-label>${'· opened'}</span></button>`).join('')}
        </div>
        ${LENSES.map(l => `<div class="lens-panel" id="lens-${l.id}" data-lens-panel="${l.id}" role="region" aria-label="${L(l.label)}">
          <h4 class="lens-panel__title">${L(l.label)}</h4>
          <p class="lens-panel__fact">${L(l.fact)}</p>
          <p class="lens-panel__src">${'Source:'} ${src}</p>
          <p class="lens-panel__read"><span>${'Why it matters (my interpretation)'}</span>${L(l.read)}</p>
        </div>`).join('')}
        <p class="lenses__hint" data-lens-hint>${'Open at least one thread — or continue whenever you like.'}</p>
      </div>`;
    } else if (f.id === 'C') {
      inner = `<ul class="xp-points">${f.points.map(p => `<li>${L(p)}</li>`).join('')}</ul>
        <figure class="xp-seat-note"><span class="xp-seat-note__mark" aria-hidden="true"></span><figcaption>${L(f.seat)}</figcaption></figure>`;
    } else if (f.id === 'D') {
      inner = `<fieldset class="choices" data-choices><legend class="sr-only">${L(f.title)}</legend>
        ${CHOICES.map(c => `<label class="choice"><input type="radio" name="next-thread" value="${c.id}" data-station="${c.station}"><span class="choice__box"><span class="choice__label">${L(c.label)}</span><span class="choice__result">${L(c.result)}</span></span></label>`).join('')}
        </fieldset>
        <p class="choices__private">${'Your choice is not sent anywhere.'}</p>
        <p><button type="button" class="btn btn--signal" data-reveal>${L(f.reveal)} <span aria-hidden="true">${'→'}</span></button></p>`;
    } else if (f.id === 'A') {
      inner = `<p class="xp-tag">${L(f.tag)}</p>`;
    }
    const prev = i > 0 ? `<button type="button" class="xp-nav__btn" data-frame-prev>${'← Back'}</button>` : '<span></span>';
    const next = f.next ? `<button type="button" class="xp-nav__btn xp-nav__btn--next" data-frame-next>${L(f.next)} <span aria-hidden="true">${'→'}</span></button>` : '';
    return `<article class="xp-frame" id="frame-${f.id}" data-frame="${f.id}" aria-labelledby="frame-${f.id}-h">
      <div class="xp-frame__art">${ART[f.id]()}</div>
      <div class="xp-frame__text">
        <p class="xp-kicker">${L(f.kicker)} <span class="xp-count">${n(i + 1)} / ${n(4)}</span></p>
        <h3 id="frame-${f.id}-h" class="xp-title" tabindex="-1">${L(f.title)}</h3>
        <p class="xp-body">${L(f.body)}</p>
        ${inner}
        <div class="xp-nav">${prev}${next}</div>
      </div>
    </article>`;
  };
  const experience = `
<section class="lab-view lab-view--experience" id="experience" role="tabpanel" aria-labelledby="tab-experience" tabindex="-1" data-view="experience">
  <h2 class="sr-only">${L(LAB.views.experience.label)}</h2>
  <div class="xp" data-xp>
    <div class="wrap">
      <p class="xp-intro">${'A visitor micro-experience designed for roughly 60–90 seconds (a design target, not measured). No audio or special device needed.'}</p>
      <div class="xp-stage" data-stage>${FRAMES.map(frame).join('')}</div>
      <p class="sr-only" aria-live="polite" data-xp-live></p>
    </div>
  </div>
</section>`;

  // ----- PROGRAMME -----
  const pnav = [
    ['p-thesis', 'Thesis'], ['p-arc', 'Interpretive arc'], ['p-journey', 'Visitor journey'],
    ['p-run', 'Run-of-show'], ['p-ops', 'Operational decision'], ['p-people', 'Staffing & access'],
    ['p-risk', 'Gates & contingency'], ['p-budget', 'Budget & KPIs'], ['p-pilot', 'Pilot'], ['p-docs', 'Documents'],
  ];
  const sec = (id, kicker, title, body) => `<section class="prog-sec" id="${id}" aria-labelledby="${id}-h"><p class="prog-sec__kicker">${kicker}</p><h3 class="prog-sec__title" id="${id}-h">${title}</h3>${body}</section>`;
  const maxW = Math.max(...P.runOfShow.map(r => r.w));
  const programme = `
<section class="lab-view lab-view--programme" id="programme" role="tabpanel" aria-labelledby="tab-programme" tabindex="-1" data-view="programme">
  <div class="wrap prog">
    <div class="prog-sheet-head">
      <div><p class="doc__type">${'Cultural programme design sheet'}</p><h2 class="prog-title">${L(LAB.proposal)}</h2></div>
      <p class="light light--proposed"><span class="light__g" aria-hidden="true"></span><span class="light__l">2026 proposed extension</span></p>
    </div>
    <nav class="prog-nav" aria-label="${'Programme sections'}"><ol>${pnav.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>

    ${sec('p-thesis', '01 · Thesis & sources', 'What the programme is trying to say', `
      <p class="prog-thesis">${L(P.thesis)}</p>
      <div class="ledger"><div class="ledger__col ledger__col--doc"><h4>${'Original documented concept (year unverified)'}</h4><ul>${P.documented.map(x => `<li>${L(x)}</li>`).join('')}</ul></div>
      <div class="ledger__col ledger__col--prop"><h4>${'New proposed cultural activation, 2026'}</h4><ul>${P.proposed.map(x => `<li>${L(x)}</li>`).join('')}</ul></div></div>
      <dl class="prog-dl">${P.sourceChoices.map(s => `<div><dt>${L(s.k)}</dt><dd>${L(s.v)}</dd></div>`).join('')}</dl>`)}

    ${sec('p-arc', '02 · Interpretive arc & audiences', 'Every frame you saw has a station on site', `
      <div class="table-scroll" tabindex="0" role="region" aria-label="${'Interpretive arc'}"><table class="arc-table">
        <thead><tr><th scope="col">${'Frame'}</th><th scope="col">${'Station'}</th><th scope="col">${'Visitor does'}</th><th scope="col">${'Interpretive aim'}</th></tr></thead>
        <tbody>${STATIONS.map(s => `<tr data-frame-row="${s.frame}" data-station-row="${s.n}"><td>${fid(s.frame)}</td><th scope="row">${n(s.n)} · ${L(s.name)}</th><td>${L(s.does)}</td><td>${L(s.aim)}</td></tr>`).join('')}</tbody>
      </table></div>
      <ul class="aud">${P.audiences.map(a => `<li><strong>${L(a.a)}</strong><span>${L(a.n)}</span></li>`).join('')}</ul>`)}

    ${sec('p-journey', '03 · Context & visitor journey', 'A hypothetical fan plaza, one-way flow', `
      <p class="note note--proposed"><span class="note__label">${'Hypothetical'}</span> ${L(P.context)}</p>
      <ol class="journey-map" data-journey-map>
        <li class="jm-entry">${'Entry'}</li>
        ${STATIONS.map(s => `<li class="jm-st${s.n >= 4 && s.n <= 5 ? ' jm-st--opt' : ''}" data-station="${s.n}"><span class="jm-st__n">${n(s.n)}</span><span class="jm-st__name">${L(s.name)}</span><span class="jm-st__f">${'Frame'} ${fid(s.frame)}${s.n >= 4 && s.n <= 5 ? (' · optional') : ''}</span></li>`).join('')}
      </ol>
      <p class="journey-map__you" data-you-are hidden></p>`)}

    ${sec('p-run', '04 · Run-of-show', 'A hypothetical event day — event-relative, illustrative', `
      <ol class="ros">${P.runOfShow.map(r => `<li class="ros__row ros__row--${r.kind}"><span class="ros__t">${L(r.t)}</span><span class="ros__bar" style="--w:${Math.round(r.w / maxW * 100)}%" aria-hidden="true"></span><span class="ros__what">${L(r.what)}</span></li>`).join('')}</ol>
      <ul class="ros-key" aria-label="${'Key'}"><li class="k-ops">${'Operations'}</li><li class="k-flow">${'Continuous experience'}</li><li class="k-maker">${'Practitioner session'}</li><li class="k-quiet">${'Low traffic'}</li><li class="k-peak">${'Peak'}</li></ul>`)}

    ${sec('p-ops', '05 · Operational decision', L(OPS.title), `
      <div class="ops" data-ops data-mode="standard">
        <p class="ops__lede">${L(OPS.lede)}</p>
        <p class="ops__label">${L(OPS.label)}</p>
        <div class="ops__toggle" role="radiogroup" aria-label="${'Operating mode'}">
          <label><input type="radio" name="ops-mode" value="standard" checked><span>${L(OPS.modes.standard)}</span></label>
          <label><input type="radio" name="ops-mode" value="busy"><span>${L(OPS.modes.busy)}</span></label>
        </div>
        <ol class="ops-flow" aria-hidden="true">
          <li class="of of--lane">${'Viewing-only lane'}</li>
          ${STATIONS.map(s => `<li class="of${s.n >= 4 && s.n <= 5 ? ' of--opt' : ''}"><span>${n(s.n)}</span>${L(s.name)}</li>`).join('')}
        </ol>
        <div class="table-scroll" tabindex="0" role="region" aria-label="${'Mode comparison'}"><table class="ops-table">
          <thead><tr><th scope="col">${'Aspect'}</th><th scope="col" class="col-standard">${L(OPS.modes.standard)}</th><th scope="col" class="col-busy">${L(OPS.modes.busy)}</th><th scope="col">${'Status'}</th></tr></thead>
          <tbody>${OPS.rows.map(r => `<tr class="${r.changed ? 'is-changed' : 'is-kept'}"><th scope="row">${L(r.k)}</th><td class="col-standard">${L(r.standard)}</td><td class="col-busy">${L(r.busy)}</td><td><span class="ops-badge ops-badge--${r.changed ? 'changed' : 'kept'}">${r.changed ? '' : ICON.lock}${r.changed ? L(OPS.changed) : L(OPS.kept)}</span></td></tr>`).join('')}</tbody>
        </table></div>
        <p class="ops__now" aria-live="polite" data-ops-live></p>
        <p class="ops__principle">${L(OPS.principle)}</p>
      </div>`)}

    ${sec('p-people', '06 · Staffing, access & partners', 'Who works, and whose comfort we plan for', `
      <dl class="prog-dl prog-dl--grid">${P.staffing.map(s => `<div><dt>${L(s.r)}</dt><dd>${L(s.d)}</dd></div>`).join('')}</dl>
      <p class="source-caption">${L(P.staffingNote)}</p>
      <div class="access">${P.access.map(g => `<div><h4>${L(g.g)}</h4><ul class="checks">${g.items.map(i => `<li>${L(i)}</li>`).join('')}</ul></div>`).join('')}</div>
      <div class="partners"><h4>${'Potential partner types'} <span class="light light--proposed"><span class="light__g" aria-hidden="true"></span><span class="light__l">Not contacted</span></span></h4><ul>${P.partners.map(x => `<li>${L(x)}</li>`).join('')}</ul></div>`)}

    ${sec('p-risk', '07 · Readiness gates, capacity & contingency', 'Three reasons not to open — and assumptions to test', `
      <ol class="gates-list">${P.gates.map((g, i) => `<li><span class="gates-list__n" aria-hidden="true">${n(String(i + 1).padStart(2, '0'))}</span><strong>${L(g.k)}</strong> ${L(g.v)}</li>`).join('')}</ol>
      <p class="source-caption">${L(P.gatesNote)}</p>
      <ul class="prog-list">${P.capacity.map(x => `<li>${L(x)}</li>`).join('')}</ul>
      <div class="table-scroll" tabindex="0" role="region" aria-label="${'Contingencies'}"><table class="risk-table"><thead><tr><th scope="col">${'If…'}</th><th scope="col">${'Then…'}</th></tr></thead><tbody>${P.contingency.map(c => `<tr><th scope="row">${L(c.r)}</th><td>${L(c.m)}</td></tr>`).join('')}</tbody></table></div>
      <h4 class="prog-h4">${'Proposed material sources'}</h4><ul class="prog-list">${P.materials.map(x => `<li>${L(x)}</li>`).join('')}</ul>
      <h4 class="prog-h4">${'Ethical considerations'}</h4><ul class="checks">${P.ethics.map(x => `<li>${L(x)}</li>`).join('')}</ul>`)}

    ${sec('p-budget', '08 · Budget & KPIs', 'Categories without prices, measures without data', `
      <ul class="budget">${P.budget.map(x => `<li>${L(x)}</li>`).join('')}</ul>
      <p class="source-caption">${L(P.budgetNote)}</p>
      <dl class="prog-dl prog-dl--grid">${P.kpis.map(k => `<div><dt>${L(k.k)}</dt><dd>${L(k.v)}</dd></div>`).join('')}</dl>
      <p class="source-caption">${L(P.kpiNote)}</p>
      <h4 class="prog-h4">${'Evaluation questions'}</h4><ul class="prog-list">${P.evaluation.map(x => `<li>${L(x)}</li>`).join('')}</ul>`)}

    ${sec('p-pilot', '09 · Test the experience', L(PILOT.title), `
      <p class="pilot-status" role="status"><span class="pilot-status__dot" aria-hidden="true"></span><strong>${L(PILOT.status)}</strong> — ${L(PILOT.statusNote)}</p>
      <ol class="steps steps--pilot">${PILOT.steps.map((s, i) => `<li><span class="steps__n" aria-hidden="true">${n(String(i + 1).padStart(2, '0'))}</span><h4>${L(s.t)}</h4><p>${L(s.d)}</p></li>`).join('')}</ol>
      <div class="table-scroll" tabindex="0" role="region" aria-label="${L(PILOT.sheetTitle)}"><table class="pilot-table"><caption>${L(PILOT.sheetTitle)}</caption><thead><tr>${PILOT.sheet.map(h => `<th scope="col">${L(h)}</th>`).join('')}</tr></thead><tbody><tr><td colspan="${PILOT.sheet.length}" class="pilot-empty">${L(PILOT.empty)}</td></tr></tbody></table></div>`)}

    ${sec('p-docs', '10 · Documents', 'The full planning, as downloadable PDFs', `
      <p class="prog-thesis">${'Written in 2026 for this portfolio. Proposal documents — not commissions, approvals or reports of a delivered event.'}</p>
      ${docLinks('prog-docs')}`)}
  </div>
</section>`;

  // ----- VERIFY -----
  const verify = `
<section class="lab-view lab-view--verify" id="verify" role="tabpanel" aria-labelledby="tab-verify" tabindex="-1" data-view="verify">
  <div class="wrap ver">
    <h2 class="ver-title">${'Where every claim comes from, and why it was designed this way'}</h2>
    <div class="ver-legend" role="group" aria-label="${'Filter claims by category'}" data-ver-filters>
      <button type="button" class="chip" aria-pressed="true" data-cat="all">${'All'} <span class="chip__count">${n(CLAIMS.length)}</span></button>
      ${Object.entries(CATS).map(([k, c]) => `<button type="button" class="chip chip--${k}" aria-pressed="false" data-cat="${k}"><span class="cat-dot cat-dot--${k}" aria-hidden="true"></span>${L(c.label)} <span class="chip__count">${n(CLAIMS.filter(x => x.cat === k).length)}</span></button>`).join('')}
    </div>
    <p class="ver-legend__notes">${Object.entries(CATS).map(([k, c]) => `<span><span class="cat-dot cat-dot--${k}" aria-hidden="true"></span>${L(c.label)}: ${L(c.note)}</span>`).join('')}</p>
    <label class="ver-current"><input type="checkbox" data-ver-current> ${'Highlight claims behind my current frame'}</label>
    <div class="table-scroll" tabindex="0" role="region" aria-label="${'Claim register'}"><table class="claims">
      <thead><tr><th scope="col">${'Claim'}</th><th scope="col">${'Category'}</th><th scope="col">${'Frame'}</th><th scope="col">${'Source'}</th></tr></thead>
      <tbody>${CLAIMS.map(c => `<tr data-cat="${c.cat}" data-where="${c.where}"><td class="claims__c">${L(c.c)}</td><td data-label="${'Category'}"><span class="cat-tag cat-tag--${c.cat}">${L(CATS[c.cat].label)}</span></td><td data-label="${'Frame'}">${fid(c.where)}</td><td data-label="${'Source'}">${c.url ? `<a class="link" href="${UNESCO_SADU.url}" target="_blank" rel="noopener" lang="en">${typeof c.src === 'string' ? c.src : L(c.src)}</a>` : L(c.src)}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="source-caption">${L(UNESCO_SADU.note)}</p>

    <h3 class="ver-h">${'From the original deck'}</h3>
    <div class="ver-orig">
      <div><p class="ver-orig__k"><span class="cat-tag cat-tag--original">${L(CATS.original.label)}</span></p>
        <p>${'Product types listed in the Sadu in Motion deck (p.4):'}</p>
        <ul class="ver-orig__list">${ORIGINAL_OBJECTS.map(o => `<li>${L(o)}</li>`).join('')}</ul></div>
      <div><p>${'Colour palette as given in the deck (p.9):'}</p>
        <ul class="ver-orig__pal">${SADU_PALETTE.map(h => `<li><span style="background:${h}" aria-hidden="true"></span><code>${h}</code></li>`).join('')}</ul>
        <p class="source-caption">${'The deck\'s images are not published: they are placeholders or third-party references. The football in Frame A is a new illustration.'}</p></div>
    </div>

    <h3 class="ver-h">${'Decision log'}</h3>
    <ol class="decisions">${DECISIONS.map((d, i) => `<li class="decision"><p class="decision__n">${n(String(i + 1).padStart(2, '0'))}</p><h4>${L(d.q)}</h4>
      <dl><div><dt>${'Alternative considered'}</dt><dd>${L(d.alt)}</dd></div><div><dt>${'Why'}</dt><dd>${L(d.why)}</dd></div><div><dt>${'Trade-off'}</dt><dd>${L(d.cost)}</dd></div></dl></li>`).join('')}</ol>

    <div class="ver-foot">
      <div><h3 class="ver-h">${'What is withheld'}</h3><ul class="checks">${WITHHELD.map(w => `<li>${L(w)}</li>`).join('')}</ul></div>
      <div><h3 class="ver-h">${'Keep reading'}</h3>
        <ul class="plain-list"><li><a class="link" href="${caseHref}">${'The full Sadu in Motion case study'}</a></li>
        <li><a class="link" href="${UNESCO_SADU.url}" target="_blank" rel="noopener" lang="en">${UNESCO_SADU.label}</a></li>
        <li><a class="link" href="${UNESCO_SADU.url2025}" target="_blank" rel="noopener" lang="en">UNESCO — Decision 20.COM 7.B.54 (2025 extension, with Qatar)</a></li>
        <li><a class="link" href="${UNESCO_SADU.url2020}" target="_blank" rel="noopener" lang="en">UNESCO — Decision 15.COM 8.B.4 (original inscription, 2020)</a></li></ul>
        <h3 class="ver-h">${'Documents (2026, proposed)'}</h3>${docLinks('plain-list')}</div>
    </div>
  </div>
</section>`;

  const i18n = {
    frame: T(LAB.context.frame, lang), lenses: T(LAB.context.lenses, lang), choice: T(LAB.context.choice, lang), none: T(LAB.context.none, lang), station: T(LAB.context.stationNow, lang),
    fids: { A: fid('A'), B: fid('B'), C: fid('C'), D: fid('D') },
    frames: Object.fromEntries(FRAMES.map(f => [f.id, T(f.title, lang)])),
    stations: Object.fromEntries(STATIONS.map(s => [s.n, T(s.name, lang)])),
    lensNames: Object.fromEntries(LENSES.map(l => [l.id, T(l.label, lang)])),
    choiceNames: Object.fromEntries(CHOICES.map(c => [c.id, T(c.label, lang)])),
    of: 'of',
    youAre: 'You are here in the experience: station',
    chosen: 'Your next thread leads to station',
    opsLive: { standard: 'Showing the standard encounter.', busy: 'Busy-day adaptation: five aspects change, two stay fixed.' },
    nums: false,
  };
  const json = JSON.stringify(i18n).replace(/</g, '\\u003c');
  return `<script type="application/json" id="lab-i18n">${json}</script><div class="lab" data-lab>${head}<div class="lab-views">${experience}${programme}${verify}</div></div>`;
}
