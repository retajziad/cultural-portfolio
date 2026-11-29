// Project-specific embedded artifacts ("experience modules").
import * as C from '../content/index.mjs';
import * as LAB from '../content/lab.mjs';

export function renderModule(name, ctx, p) {
  const { lang, T, t, num, esc } = ctx;
  const L = (en) => en;

  switch (name) {
    // ---------------- SAUDI FASHION WORKSHOP (Beit Al Thaqafa) ----------------
    case 'workshop-roles':
      return `<ul class="wroles" aria-label="Responsibilities in the delivered workshop">${['Cultural research', 'Reference curation', 'Session content', 'Visual communication', 'Public facilitation'].map(r => `<li>${r}</li>`).join('')}</ul>`;
    // Retrospective synthesis of the work process (not an original schedule)
    case 'workshop-process': {
      const P = C.workshopProcess;
      return `<ol class="wthread" aria-label="Retrospective summary of the work process, in five steps from research to delivery">${P.map((s, i) => `<li class="wthread__s${i === P.length - 1 ? ' is-delivered' : ''}">
          <span class="wthread__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span class="wthread__k">${T(s.k)}</span>
          <span class="wthread__b">${T(s.body)}</span>
          ${i === P.length - 1 ? '<span class="wthread__tag"><span class="light light--delivered"><span class="light__g" aria-hidden="true"></span><span class="light__l">Delivered</span></span></span>' : ''}
        </li>`).join('')}</ol>`;
    }
    // Proposed 2026 method + practice exercise. Works without JS: answers sit in <details>.
    case 'workshop-ska': {
      const M = C.workshopSKA, X = C.workshopPractice;
      return `<div class="ska">
        <ol class="ska__steps">${M.map(m => `<li class="ska__step ska__step--${m.k.toLowerCase()}">
          <p class="ska__k">${m.k}</p><p class="ska__q">${T(m.q)}</p><p class="ska__b">${T(m.body)}</p>
          <p class="ska__g"><span>Facilitator guardrail</span> ${T(m.guard)}</p></li>`).join('')}</ol>
        <section class="ska__try" aria-labelledby="ska-try-h" data-ska>
          <h3 id="ska-try-h" class="ska__th">Try it: SEE, KNOW or ASK?</h3>
          <p class="ska__note">Six practice statements written for this portfolio. They describe no real garment, make no regional claim and were not part of the original workshop.</p>
          <ol class="ska__list">${X.map((x, i) => `<li class="ska__item" data-answer="${x.a}">
            <fieldset><legend><span class="ska__i" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span> “${T(x.s)}”</legend>
              <div class="ska__opts">${['SEE', 'KNOW', 'ASK'].map(o => `<label><input type="radio" name="ska-${i}" value="${o}"><span>${o}</span></label>`).join('')}</div>
            </fieldset>
            <p class="ska__fb" aria-live="polite" data-ska-fb></p>
            <details class="ska__ans"><summary>Show the answer</summary><p><strong>${x.a}.</strong> ${T(x.why)}</p></details>
          </li>`).join('')}</ol>
        </section>
      </div>`;
    }
    // Proposed 60-minute repeat session (not the historical agenda)
    case 'workshop-agenda': {
      const A = C.workshopAgenda;
      return `<div class="wagenda">
        <p class="wagenda__flag"><span class="light light--proposed"><span class="light__g" aria-hidden="true"></span><span class="light__l">Proposed 2026 · Not delivered</span></span> Not the timetable of the historical workshop.</p>
        <div class="wagenda__bar" aria-hidden="true">${A.map((a, i) => `<span style="flex:${a.min}" class="wagenda__seg wagenda__seg--${i}">${a.min}′</span>`).join('')}</div>
        <ol class="wagenda__list" aria-label="Proposed 60-minute repeat session">${A.map(a => `<li><p class="wagenda__t">${T(a.t)}<span class="sr-only"> minutes</span></p><div><h3 class="wagenda__m">${T(a.moment)}</h3><p>${T(a.action)}</p></div></li>`).join('')}</ol>
        <p class="wagenda__alt"><strong>Participation alternatives:</strong> watch-only, spoken response, short writing, or an accessible large-print reference. Participation is never compulsory, and no photography of participants is assumed.</p>
        <p class="module-foot">Illustrative timings only. No future session has been scheduled, staffed or tested.</p>
      </div>`;
    }
    // Generic downloads (used by the workshop page; Hirfatna keeps its own module)
    case 'project-docs': {
      const D = (p && p.docs) || C.workshopDocs;
      const kb = (b) => Math.round(b / 1000);
      return `<ul class="wdocs">${D.items.map(d => `<li class="wdocs__i">
        <a class="wdocs__a" href="${ctx.asset(D.dir + d.file)}" download="${d.file}" type="application/pdf">
          <span class="wdocs__status">${T(d.status)}</span>
          <span class="wdocs__t">${T(d.title)}</span>
          <span class="wdocs__b">${T(d.body)}</span>
          <span class="wdocs__meta"><span>PDF · ${d.pages} pages · ${kb(d.bytes)} KB</span><span class="wdocs__dl" aria-hidden="true">Download ↓</span></span>
          <span class="sr-only"> — download PDF</span>
        </a></li>`).join('')}</ul>`;
    }

    // ---------------- HIRFATNA ----------------
    // 2025 layer: the proposal calendar (deck p.12). Budget figures are deliberately absent (no currency in source).
    case 'hirfatna-calendar': {
      const cal = C.hirfatnaCalendar;
      const byM = {}; cal.forEach(c => { byM[c.m] = c; if (c.m === 7) byM[8] = { ...c, cont: true }; });
      const months = Array.from({ length: 12 }, (_, i) => i + 1);
      const mName = (m) => new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(new Date(2025, m - 1, 1));
      return `<div class="calendar calendar--2025" data-calendar>
        <p class="hf-legend"><span class="hf-layer hf-layer--original">Original · 2025</span> Independently developed proposal — not an implemented programme. Event names are the proposal's intended contexts, not partners.</p>
        <div class="calendar__grid" role="tablist" aria-label="2025 proposal calendar — choose a month">
          ${months.map(m => { const c = byM[m]; return c && !c.cont
            ? `<button class="calendar__m is-on" role="tab" type="button" id="cal-tab-${m}" aria-controls="cal-${m}" aria-selected="${m === 1 ? 'true' : 'false'}" data-cal="${m}"><span class="calendar__mn">${mName(m)}</span><span class="calendar__sector">${T(C.hirfatnaSectors[c.sector])}</span></button>`
            : c && c.cont ? `<div class="calendar__m is-cont" aria-hidden="true"><span class="calendar__mn">${mName(m)}</span><span class="calendar__sector">↳ ${T(C.hirfatnaSectors[c.sector])}</span></div>`
            : `<div class="calendar__m is-empty" aria-hidden="true"><span class="calendar__mn">${mName(m)}</span><span class="calendar__sector">No entry</span></div>`; }).join('')}
        </div>
        <div class="calendar__panels">
          ${cal.map(c => `<article class="calendar__panel" role="tabpanel" id="cal-${c.m}" aria-labelledby="cal-tab-${c.m}" data-cal-panel="${c.m}">
            <p class="calendar__when">${T(c.month)} 2025 · ${T(C.hirfatnaSectors[c.sector])} <span class="calendar__flag">Proposed · not implemented</span></p>
            <h4><span class="calendar__ctx">Intended context:</span> ${T(c.platform)}</h4>
            <p>${T(c.initiative)}</p>
          </article>`).join('')}
        </div>
        <p class="module-foot">Redrawn from the proposal's calendar (ten entries; no April entry; July and August combined). Initiative wording condensed from the proposal's initiative pages.</p>
      </div>`;
    }
    // 2026 layer: the pivot from object to knowledge
    case 'hirfatna-pivot': {
      const col = (cls, label, steps) => `<div class="pivot__col pivot__col--${cls}"><p class="pivot__label">${label}</p><ol class="pivot__flow">${steps.map((s, i) => `<li${s[1] ? ' class="is-new"' : ''}><span class="pivot__n" aria-hidden="true">${i + 1}</span>${s[0]}</li>`).join('')}</ol></div>`;
      return `<div class="pivot" role="group" aria-label="Original 2025 concept compared with the proposed 2026 programme development">
        ${col('original', '<span class="hf-layer hf-layer--original">Original 2025 concept</span>', [['Event'], ['Craft visibility'], ['Participation or purchase']])}
        <p class="pivot__arrow" aria-hidden="true">→</p>
        ${col('designed', '<span class="hf-layer hf-layer--designed">Proposed 2026 programme development</span>', [['Event'], ['Meet the maker', 1], ['Understand the process', 1], ['Optional participation', 1], ['Reflection / optional purchase', 1]])}
      </div>
      <p class="module-foot">Highlighted steps are what the 2026 extension adds before any purchase.</p>`;
    }
    // 2026 layer: the visitor route (Programme & Curatorial Brief p.2)
    case 'hirfatna-route': {
      const J = C.hirfatnaJourney;
      return `<div class="hroute">
        <ol class="hroute__steps">${J.map(s => `<li class="hroute__step${s.optional ? ' is-optional' : ''}">
          <p class="hroute__n" aria-hidden="true">${s.n}</p>
          <h3 class="hroute__t">${T(s.title)}${s.optional ? ' <span class="hroute__opt">optional</span>' : ''}</h3>
          <p class="hroute__q">“${T(s.q)}”</p>
          <p class="hroute__b">${T(s.body)}</p>
          <p class="hroute__time"><span class="sr-only">Planned duration: </span>${T(s.time)}</p>
        </li>`).join('')}</ol>
        <div class="hroute__watch">
          <p class="hroute__wt">Watch-only route</p>
          <p>Encounter → Meet the Maker → See the Process → Continue the Story. Shorter, always available, and no pressure to take part or to buy.</p>
        </div>
        <p class="module-foot">Hands-on route ≈ 16–21 minutes. All durations are planning assumptions and have not been tested. One craft per activation; the technique is chosen with a practitioner.</p>
      </div>`;
    }
    // 2026 layer: run of show (Activation Run Sheet)
    case 'hirfatna-runshow': {
      const R = C.hirfatnaRunShow;
      return `<div class="runshow">
        <p class="module-label"><span class="hf-layer hf-layer--designed">Designed · 2026</span> Illustrative four-hour run of show — not booked or implemented. Times are relative to public opening.</p>
        <div class="table-scroll" tabindex="0" role="region" aria-label="Run of show"><table>
          <caption class="sr-only">Illustrative run of show for a four-hour HIRFATNA LIVE pop-up</caption>
          <thead><tr><th scope="col">Timing</th><th scope="col">Activity</th><th scope="col">Lead role</th><th scope="col">Ready / check</th></tr></thead>
          <tbody>${R.map(r => `<tr${r.t.startsWith('00:00') ? ' class="is-live"' : ''}><th scope="row">${T(r.t)}</th><td>${T(r.what)}</td><td>${T(r.who)}</td><td>${T(r.ready)}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;
    }
    // 2026 layer: roles, readiness gates and live decision rules
    case 'hirfatna-ops':
      return `<div class="hops">
        <div class="hops__block">
          <h3 class="hops__h">Proposed roles <span>to source and pay for</span></h3>
          <ul class="hops__roles">${C.hirfatnaRoles.map(r => `<li><strong>${T(r.role)}</strong> ${T(r.body)}</li>`).join('')}</ul>
          <p class="module-foot">Final staffing is subject to a site risk assessment.</p>
        </div>
        <div class="hops__block">
          <h3 class="hops__h">Readiness gates <span>all must pass before opening</span></h3>
          <ol class="hops__gates">${C.hirfatnaGates.map((g, i) => `<li><span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${T(g)}</li>`).join('')}</ol>
        </div>
        <div class="hops__block hops__block--wide">
          <h3 class="hops__h">Three live decisions <span>written before they are needed</span></h3>
          <ol class="hops__dec">${C.hirfatnaDecisions.map(d => `<li><p class="hops__if"><span>If</span> ${T(d.trigger)}</p><p class="hops__then"><span>Then</span> ${T(d.action)}</p></li>`).join('')}</ol>
        </div>
      </div>`;
    // 2026 layer: cost model with no prices
    case 'hirfatna-budget':
      return `<div class="hbudget">
        <p class="module-label"><span class="hf-layer hf-layer--designed">Designed · 2026</span> Cost model for one activation — every amount is quotation pending</p>
        <div class="table-scroll" tabindex="0" role="region" aria-label="Budget categories"><table>
          <caption class="sr-only">Budget categories for one proposed activation; no prices have been quoted</caption>
          <thead><tr><th scope="col">Category</th><th scope="col">Basis for costing</th><th scope="col">Amount</th></tr></thead>
          <tbody>${C.hirfatnaBudget.map(([k, v]) => `<tr><th scope="row">${T(k)}</th><td>${T(v)}</td><td class="hbudget__q">Quotation pending</td></tr>`).join('')}</tbody>
        </table></div>
        <p class="module-foot">The 2025 proposal's preliminary estimates are not reused as the price of this pop-up.</p>
      </div>`;
    // Downloads: real authored PDFs, served from /docs/hirfatna/
    case 'hirfatna-docs':
      return `<ul class="hdocs">${C.hirfatnaDocs.map(d => `<li class="hdocs__i">
        <a class="hdocs__a" href="${ctx.asset('docs/hirfatna/' + d.file)}" download type="application/pdf">
          <span class="hdocs__layer">Proposed 2026 portfolio extension</span>
          <span class="hdocs__t">${T(d.title)}</span>
          <span class="hdocs__b">${T(d.body)}</span>
          <span class="hdocs__meta">PDF · ${d.pages} ${d.pages === 1 ? 'page' : 'pages'} · ${d.kb} KB <span class="hdocs__dl" aria-hidden="true">Download ↓</span></span>
          <span class="sr-only"> — download PDF</span>
        </a></li>`).join('')}</ul>`;

    // ---------------- SADU ----------------
    // ---------------- SADU IN MOTION · original concept (documented) ----------------
    // Five concept categories from the deck (p.4). Line pictograms are new portfolio drawings, not product art.
    case 'sadu-objects': {
      const icons = {
        'Football': 'M50 12 A38 38 0 1 1 49.9 12 M50 32 L65 43 L59 61 L41 61 L35 43 Z',
        'Equestrian helmet': 'M16 66 C16 32 84 32 84 66 L92 70 L16 70 Z M30 52 L70 52',
        'Boxing glove': 'M30 82 L30 42 C30 22 72 20 72 42 L72 64 C72 76 61 82 50 82 Z M30 62 L55 62',
        'Padel equipment': 'M50 12 C71 12 79 26 79 40 C79 57 66 65 56 67 L54 90 L46 90 L44 67 C34 65 21 57 21 40 C21 26 29 12 50 12 Z',
        'Sports bag': 'M18 40 L82 40 L82 82 L18 82 Z M38 40 C38 25 62 25 62 40',
      };
      return `<ol class="objwall" aria-label="Five concept categories from the original deck">${C.saduObjects.map((o, i) => `<li class="objwall__i">
          <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="${icons[o.name]}" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 94 H94" stroke="var(--acc)" stroke-width="2" stroke-dasharray="2 4"/></svg>
          <p class="objwall__n">${String(i + 1).padStart(2, '0')} · Concept category</p>
          <h3 class="objwall__t">${T(o.name)}</h3>
          <p class="objwall__d">${T(o.note)}</p></li>`).join('')}</ol>
        <p class="module-foot">Line pictograms drawn for this page in 2026 to name each category. They are not product designs, renders or deck artwork.</p>`;
    }
    case 'sadu-palette':
      return `<div class="palette"><p class="module-label">Colour palette documented in the original deck</p><ul>${C.saduPalette.map(h => `<li><span style="background:${h}"></span><code>${h}</code></li>`).join('')}</ul></div>`;
    // ---------------- SADU · retrospective pivot ----------------
    case 'sadu-pivot':
      return `<figure class="pivot-thread" role="group" aria-label="Diagram: a thread runs from the sports object, past the pattern, toward the people, practice and place it leaves behind">
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 150 C 180 150, 220 60, 400 60 S 640 150, 800 110 S 940 40, 1000 40" fill="none" stroke="currentColor" stroke-width="2"/>
          <path d="M0 150 C 180 150, 220 60, 400 60" fill="none" stroke="var(--acc)" stroke-width="5"/>
          <circle cx="400" cy="60" r="7" fill="var(--acc)"/>
        </svg>
        <figcaption class="pivot-thread__labels"><span>The object</span><span>The pattern</span><span class="is-faint">People · Practice · Place</span></figcaption>
      </figure>`;
    // ---------------- SADU · external heritage (UNESCO) ----------------
    case 'sadu-threads':
      return `<ol class="threads3">${C.saduThreads.map((th, i) => `<li class="threads3__i threads3__i--${i}"><h3 class="threads3__k">${T(th.k)}</h3><p>${T(th.body)}</p></li>`).join('')}</ol>`;
    // ---------------- SADU · The Missing Thread (proposed) ----------------
    case 'sadu-frames': {
      const lab = (h) => ctx.href(ctx.route, 0, 'lab', 0, h);
      return `<div class="frames4">
        <p class="module-label">Experience it — four digital frames in the existing Cultural Programme Lab</p>
        <ol class="frames4__list">${C.saduFrames.map(f => `<li class="frames4__i${f.id === 'C' ? ' is-empty' : ''}"><span class="frames4__id" aria-hidden="true">${f.id}</span><h3 class="frames4__t"><span class="sr-only">Frame ${f.id}: </span>${T(f.t)}</h3><p>${T(f.d)}</p></li>`).join('')}</ol>
        <p class="frames4__cta"><a class="btn btn--signal" href="${lab('#experience')}">Enter the Cultural Programme Lab</a></p>
        <p class="module-foot">Interactive portfolio proposal — a digital model of the idea, not a usability-tested visitor installation or a filmed visit.</p>
      </div>`;
    }
    case 'sadu-stations': {
      const S = LAB.STATIONS;
      const lab = (h) => ctx.href(ctx.route, 0, 'lab', 0, h);
      return `<div class="stmap">
        <p class="stmap__flag"><span class="light light--proposed"><span class="light__g" aria-hidden="true"></span><span class="light__l">Proposed 2026</span></span> Hypothetical pavilion — not booked, built, staffed, tested or delivered.</p>
        <ol class="stmap__list">${S.map(st => `<li class="stmap__st${st.optional ? ' is-optional' : ''}">
          <p class="stmap__n" aria-hidden="true">${String(st.n).padStart(2, '0')}</p>
          <h3 class="stmap__t">${T(st.name)}${st.optional ? ' <span class="stmap__opt">optional</span>' : ''}</h3>
          <p class="stmap__does">${T(st.does)}</p>
          <p class="stmap__aim"><span>Purpose</span> ${T(st.aim)}</p>
          <p class="stmap__cond"><span>Condition</span> ${T(st.cond)}</p>
          <p class="stmap__frame">Digital Lab: Frame ${st.frame}</p></li>`).join('')}</ol>
        <dl class="stmap__routes">
          <div><dt>Short route — viewing only</dt><dd><span aria-hidden="true">01 → 02 → 03 → 06</span><span class="sr-only">stations 1, 2, 3, then 6</span></dd></div>
          <div><dt>Longer route — optional</dt><dd><span aria-hidden="true">01 → 02 → 03 → [04 and/or 05] → 06</span><span class="sr-only">stations 1, 2, 3, then optionally 4 and or 5, then 6</span></dd></div>
        </dl>
        <p class="module-foot">Every cultural fact stays available without a smartphone, audio or physical participation. All site, flow, duration, staffing and material assumptions are untested. Same six stations as the <a class="link" href="${lab('#p-journey')}">Lab's Programme view</a>.</p>
      </div>`;
    }
    case 'sadu-backstage': {
      const P = LAB.PROGRAMME;
      const lab = (h) => ctx.href(ctx.route, 0, 'lab', 0, h);
      return `<div class="bstage">
        <div class="bstage__gates"><h3 class="bstage__h">Three reasons not to open</h3>
          <ol>${P.gates.map((g, i) => `<li><span class="bstage__gn" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><p><strong>If: ${T(g.k.toLowerCase())}.</strong> ${T(g.v.replace(/^[^→]*→\s*/, 'Then: '))}</p></li>`).join('')}</ol>
          <p class="module-foot">${T(P.gatesNote)}</p></div>
        <p class="bstage__line">“When time shrinks, reduce the activity — not the context or credit.”</p>
        <p class="bstage__ops">The Lab lets you switch between a <strong>Standard encounter</strong> and a <strong>Busy-day adaptation</strong> to see exactly what changes and what is locked. <a class="link" href="${lab('#p-ops')}">Open the operational decision</a></p>
        <div class="bstage__grid">
          <div><h3 class="bstage__h">Staffing assumptions <span>${T(P.staffingNote)}</span></h3><ul class="bstage__list">${P.staffing.map(r => `<li><strong>${T(r.r)}</strong> ${T(r.d)}</li>`).join('')}</ul></div>
          <div><h3 class="bstage__h">Budget <span>categories only</span></h3><ul class="bstage__list">${P.budget.map(b => { const [k, v] = b.split(' — '); return `<li><strong>${T(k)}</strong> ${T(v || '')}</li>`; }).join('')}</ul><p class="module-foot">${T(P.budgetNote)}</p></div>
        </div>
      </div>`;
    }
    case 'sadu-ledger':
      return `<div class="table-scroll" tabindex="0" role="region" aria-label="Evidence ledger"><table class="sledger">
        <caption class="sr-only">Evidence ledger: what each kind of material can and cannot show</caption>
        <thead><tr><th scope="col">Evidence category</th><th scope="col">What I can show</th></tr></thead>
        <tbody>${C.saduLedger.map(r => `<tr class="sledger__r sledger__r--${r.cat}"><th scope="row"><span class="cat-tag cat-tag--${r.cat}">${T(r.k)}</span></th><td>${T(r.v)}</td></tr>`).join('')}</tbody></table></div>`;
    case 'sadu-measures':
      return `<div class="table-scroll" tabindex="0" role="region" aria-label="Proposed measures and their current status"><table class="smeasures">
        <caption class="sr-only">Proposed evaluation measures; none has data</caption>
        <thead><tr><th scope="col">Dimension</th><th scope="col">Proposed measure</th><th scope="col">Current status</th></tr></thead>
        <tbody>${C.saduMeasures.map(m => `<tr><th scope="row">${T(m.k)}</th><td>${T(m.v)}</td><td class="smeasures__s">${T(m.s)}</td></tr>`).join('')}</tbody></table></div>`;

    // ---------------- WIJHAT ----------------
    case 'wijhat-journey': {
      const J = C.wijhatJourney;
      const modeLabel = { task: 'Mobility', choice: 'Navigation', encounter: 'Cultural layer' };
      return `<div class="journey" data-journey>
        <ol class="journey__steps">${J.map((s, i) => `<li class="journey__step mode-${s.mode}"><button type="button" aria-pressed="${i === 0}" data-step="${i}"><span class="journey__n">${num(i + 1, lang)}</span><span class="journey__mode">${modeLabel[s.mode]}</span><strong>${T(s.title, lang)}</strong></button></li>`).join('')}</ol>
        <div class="journey__stage">
          <div class="phone" aria-hidden="true"><div class="phone__screen">${J.map((s, i) => `<div class="phone__state mode-${s.mode}" data-state="${i}"${i ? ' hidden' : ''}><span class="phone__mode">${modeLabel[s.mode]}</span><span class="phone__title">${T(s.title, lang)}</span>${s.mode === 'encounter' ? '<span class="phone__wave"></span>' : '<span class="phone__map"></span>'}</div>`).join('')}</div></div>
          <div class="journey__desc" aria-live="polite">${J.map((s, i) => `<div data-desc="${i}"${i ? ' class="js-hide"' : ''}><h4>${num(i + 1, lang)} · ${T(s.title, lang)}</h4><p>${T(s.body, lang)}</p></div>`).join('')}</div>
        </div>
        <p class="module-foot">${'The four features on the deck\'s Solution slide, drawn as a diagram for this portfolio. Not prototype screens.'}</p>
      </div>`;
    }

    // ---------------- THAMRATNA ----------------
    case 'thamratna-matrix': {
      const M = C.thamratnaMatrix;
      return `<div class="rmatrix">
        <div class="rmatrix__head" aria-hidden="true"><span>${'Region'}</span><span>${'Product'}</span><span>${'Ingredients'}</span><span>${'Heritage reference'}</span><span>${'Story'}</span></div>
        <ul>${M.map(r => `<li class="rmatrix__row">
          <div class="rmatrix__img">${ctx.img(r.img, r.product, { sizes: '120px' })}</div>
          <dl>
            <div><dt>${'Region'}</dt><dd class="rmatrix__region">${T(r.region, lang)}</dd></div>
            <div><dt>${'Product'}</dt><dd><strong>${T(r.product, lang)}</strong></dd></div>
            <div><dt>${'Ingredients'}</dt><dd>${T(r.ingredient, lang)}</dd></div>
            <div><dt>${'Heritage reference'}</dt><dd>${T(r.reference, lang)}</dd></div>
            <div><dt>${'Story'}</dt><dd>${T(r.story, lang)}</dd></div>
          </dl></li>`).join('')}</ul>
        <p class="module-foot">${'Transcribed from the team deck. Motif references describe design inspiration, not the symbolic meaning of those motifs.'}</p>
      </div>`;
    }

    // ---------------- AMAD ----------------
    case 'amad-process': {
      const steps = [
        { t: 'Research', b: 'Historical and archaeological reading of Al-Faw: gold objects, figurines, inscriptions, engraved flowers, colours of local painting.',
          svg: '<rect x="18" y="18" width="64" height="64" fill="none" stroke="currentColor"/><path d="M28 36 H72 M28 48 H64 M28 60 H70 M28 72 H54" stroke="currentColor"/>' },
        { t: 'Extract', b: 'Isolate shape, texture and colour from each reference: a hump, a petal, a layered crown.',
          svg: Array.from({ length: 8 }, (_, i) => `<ellipse cx="50" cy="32" rx="7" ry="18" fill="none" stroke="currentColor" transform="rotate(${i * 45} 50 50)"/>`).join('') + '<circle cx="50" cy="50" r="5" fill="currentColor"/>' },
        { t: 'Abstract', b: 'Reduce to line and proportion; test how the form sits on a finger, an ear, a neck.',
          svg: '<path d="M20 70 C30 40 44 40 50 56 C56 40 70 40 80 70" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="66" r="18" fill="none" stroke="currentColor" stroke-dasharray="3 4"/>' },
        { t: 'Collection system', b: 'Six pieces bound by shared materials, an enamel palette (green, blue, red) and a naming logic in Arabic.',
          svg: '<circle cx="30" cy="35" r="10" fill="none" stroke="currentColor"/><circle cx="70" cy="35" r="10" fill="none" stroke="currentColor"/><circle cx="30" cy="70" r="10" fill="#2E5E4E"/><circle cx="50" cy="52" r="10" fill="#27407A"/><circle cx="70" cy="70" r="10" fill="#9A2B22"/>' },
      ];
      return `<ol class="process-cards">${steps.map((s, i) => `<li><svg viewBox="0 0 100 100" aria-hidden="true">${s.svg}</svg><span class="steps__n">${num('0' + (i + 1), lang)}</span><h4>${T(s.t, lang)}</h4><p>${T(s.b, lang)}</p></li>`).join('')}</ol>`;
    }
    case 'amad-pieces':
      return `<ol class="pieces">${C.amadPieces.map((pc, i) => `<li class="piece">
        <figure>${ctx.img(pc.img, pc.name, { sizes: '(min-width: 900px) 55vw, 100vw' })}</figure>
        <div class="piece__text"><span class="steps__n">${num(String(i + 1).padStart(2, '0'), lang)}</span><h4>${T(pc.name, lang)}</h4>
        <dl><div><dt>${'Reference'}</dt><dd>${T(pc.from, lang)}</dd></div><div><dt>${'Design translation'}</dt><dd>${T(pc.form, lang)}</dd></div></dl></div>
      </li>`).join('')}</ol>`;

    // ---------------- QANS ----------------
    case 'qans-flow':
      return `<ol class="flowchart">${C.qansFlow.map(s => `<li class="flowchart__step${s.decision ? ' is-decision' : ''}">
        <span class="flowchart__n">${num(s.n, lang)}</span><p class="flowchart__actor">${T(s.actor, lang)}</p><h4>${T(s.title, lang)}</h4><p>${T(s.body, lang)}</p>${s.decision ? `<p class="flowchart__flag">${'Human decision point'}</p>` : ''}
      </li>`).join('')}</ol><p class="module-foot">${'Workflow transcribed from the QANS team deck.'}</p>`;

    // ---------------- EMAA ----------------
    case 'emaa-path':
      return `<ol class="gates">${C.emaaPath.map((s, i) => `<li><div class="gates__step"><span class="steps__n">${num('0' + (i + 1), lang)}</span><h4>${T(s.title, lang)}</h4><p>${T(s.body, lang)}</p></div><div class="gates__gate"><span>${'Gate'}</span><p>${T(s.gate, lang)}</p></div></li>`).join('')}</ol>`;

    // ---------------- MISHKAH ----------------
    case 'mishkah-method':
      return `<ol class="inline-steps">${C.mishkahMethod.map((m, i) => `<li><span>${num('0' + (i + 1), lang)}</span>${T(m, lang)}</li>`).join('')}</ol>`;

    // ---------------- STARRY ----------------
    case 'starry-sky':
      return `<ol class="starlist">${C.starryStars.map((s, i) => `<li style="--i:${i}"><span class="starlist__mag" aria-hidden="true" style="--r:${s.r}"></span><span class="starlist__name">${s.en}</span><span class="starlist__note">${T(s.note, lang)}</span></li>`).join('')}</ol>`;
    case 'starry-palette':
      return `<div class="palette"><p class="module-label">${'Collection palette, transcribed from the deck'}</p><ul>${C.starryPalette.map(h => `<li><span style="background:${h}"></span><code>${h}</code></li>`).join('')}</ul></div>`;
    default: throw new Error('Unknown module ' + name);
  }
}

