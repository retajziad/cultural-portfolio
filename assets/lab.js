/* Cultural Programme Lab — one proposal, three views, one shared state.
   Without this script every view, frame and thread is rendered in full. */
(() => {
  const root = document.querySelector('[data-lab]');
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const $$ = (s, r = root) => Array.from(r.querySelectorAll(s));
  const I = JSON.parse(document.getElementById('lab-i18n').textContent);
  const n = (v) => String(v);
  const setBarH = () => { const b = document.querySelector('[data-lab-bar]'); if (b) document.documentElement.style.setProperty('--labbar-h', b.offsetHeight + 'px'); };
  setBarH(); addEventListener('resize', setBarH);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VIEWS = ['experience', 'programme', 'verify'];
  const FRAMES = ['A', 'B', 'C', 'D'];
  const STATION_OF = { A: 1, B: 2, C: 3 };

  // ---------- state (kept for this tab only) ----------
  const state = { view: 'experience', frame: 'A', lens: null, seen: [], choice: null, mode: 'standard' };
  try { Object.assign(state, JSON.parse(sessionStorage.getItem('lab-state') || '{}')); } catch (e) { /* storage unavailable */ }
  const save = () => { try { sessionStorage.setItem('lab-state', JSON.stringify(state)); } catch (e) { /* ignore */ } };
  const choiceStation = () => { const r = $(`input[name="next-thread"][value="${state.choice}"]`); return r ? +r.dataset.station : null; };
  const currentStation = () => STATION_OF[state.frame] || choiceStation() || 4;

  root.classList.add('is-enhanced');

  // ---------- views ----------
  const tabs = $$('[data-view-tab]');
  const panels = $$('[data-view]');
  function setView(v, { focus = false, scrollTo = null, fromHash = false } = {}) {
    if (!VIEWS.includes(v)) return;
    state.view = v;
    tabs.forEach(t => { const on = t.dataset.viewTab === v; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panels.forEach(p => { p.hidden = p.dataset.view !== v; });
    root.dataset.view = v;
    if (!fromHash) { try { history.replaceState(null, '', '#' + v); } catch (e) { /* ignore */ } }
    syncContext(); save();
    const target = scrollTo ? document.getElementById(scrollTo) : null;
    if (target) {
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      const h = target.querySelector('h2, h3'); if (h && focus) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    } else if (focus) {
      const p = document.getElementById(v); p.focus({ preventScroll: true });
      const bar = $('[data-lab-bar]'); if (bar) window.scrollTo({ top: root.querySelector('.lab-views').offsetTop - bar.offsetHeight - 70, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => setView(t.dataset.viewTab));
    t.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = i + 1;
      if (e.key === 'ArrowLeft') j = i - 1;
      if (e.key === 'Home') j = 0; if (e.key === 'End') j = tabs.length - 1;
      if (j === null) return;
      e.preventDefault(); j = (j + tabs.length) % tabs.length; tabs[j].focus(); setView(tabs[j].dataset.viewTab);
    });
  });

  // ---------- experience: frames ----------
  const frames = $$('[data-frame]');
  const live = $('[data-xp-live]');
  const stageEl = $('[data-stage]');
  function setFrame(f, { focus = true } = {}) {
    if (!FRAMES.includes(f)) return;
    state.frame = f;
    frames.forEach(el => { const on = el.dataset.frame === f; el.hidden = !on; el.classList.toggle('is-in', on); });
    $$('[data-goto-frame]').forEach(b => { const on = b.dataset.gotoFrame === f; b.setAttribute('aria-current', on ? 'step' : 'false'); b.classList.toggle('is-seen', FRAMES.indexOf(b.dataset.gotoFrame) < FRAMES.indexOf(f)); });
    const i = FRAMES.indexOf(f);
    if (live) live.textContent = `${I.frame} ${I.fids[f]} ${n(i + 1)} ${I.of} ${n(4)}: ${I.frames[f]}`;
    if (focus) {
      const h = document.getElementById(`frame-${f}-h`);
      if (h) h.focus({ preventScroll: true });
      const bar = $('[data-lab-bar]'); const top = stageEl.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0);
      if (top < -10 || top > innerHeight * 0.4) window.scrollBy({ top: top - 12, behavior: reduce ? 'auto' : 'smooth' });
    }
    syncContext(); save();
  }
  root.addEventListener('click', (e) => {
    const nx = e.target.closest('[data-frame-next]'); const pv = e.target.closest('[data-frame-prev]'); const go = e.target.closest('[data-goto-frame]');
    const i = FRAMES.indexOf(state.frame);
    if (nx) setFrame(FRAMES[Math.min(3, i + 1)]);
    if (pv) setFrame(FRAMES[Math.max(0, i - 1)]);
    if (go) { setView('experience'); setFrame(go.dataset.gotoFrame); }
  });

  // ---------- experience: threads (People / Practice / Place) ----------
  const lensBtns = $$('[data-lens]');
  const lensPanels = $$('[data-lens-panel]');
  const stage = $('[data-stage]');
  function openLens(id, { focusPanel = false } = {}) {
    state.lens = id;
    if (id && !state.seen.includes(id)) state.seen.push(id);
    lensBtns.forEach(b => { const on = b.dataset.lens === id; b.setAttribute('aria-expanded', String(on)); b.classList.toggle('is-seen', state.seen.includes(b.dataset.lens)); });
    lensPanels.forEach(p => { p.hidden = p.dataset.lensPanel !== id; });
    if (stage) stage.dataset.activeLens = id || "";
    const hint = $('[data-lens-hint]'); if (hint) hint.hidden = state.seen.length > 0;
    if (focusPanel && id) { const p = document.getElementById('lens-' + id); p.tabIndex = -1; p.focus(); }
    syncContext(); save();
  }
  lensBtns.forEach(b => b.addEventListener('click', () => openLens(b.getAttribute('aria-expanded') === 'true' ? null : b.dataset.lens)));
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !state.lens) return;
    const btn = $(`[data-lens="${state.lens}"]`);
    openLens(null); if (btn) btn.focus();
  });

  // ---------- experience: reflection + reveal ----------
  $$('input[name="next-thread"]').forEach(r => r.addEventListener('change', () => { state.choice = r.value; syncContext(); save(); }));
  const reveal = $('[data-reveal]');
  if (reveal) reveal.addEventListener('click', () => setView('programme', { focus: true, scrollTo: 'p-journey' }));

  // ---------- programme: busy-day decision ----------
  const ops = $('[data-ops]');
  if (ops) {
    const live2 = $('[data-ops-live]', ops);
    const apply = (m) => { state.mode = m; ops.dataset.mode = m; $$('input[name="ops-mode"]', ops).forEach(r => { r.checked = r.value === m; }); if (live2) live2.textContent = I.opsLive[m]; save(); };
    $$('input[name="ops-mode"]', ops).forEach(r => r.addEventListener('change', () => apply(r.value)));
    apply(state.mode || 'standard');
  }

  // ---------- verify: filters ----------
  const filt = $('[data-ver-filters]');
  const rows = $$('.claims tbody tr');
  const cur = $('[data-ver-current]');
  if (filt) filt.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    $$('[data-cat]', filt).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    rows.forEach(r => { r.hidden = !(b.dataset.cat === 'all' || r.dataset.cat === b.dataset.cat); });
  });
  if (cur) cur.addEventListener('change', syncContext);

  // ---------- shared context, reflected in every view ----------
  function syncContext() {
    const st = currentStation();
    const line = $('[data-context-line]');
    if (line) {
      const parts = [`${I.frame} ${I.fids[state.frame]} — ${I.frames[state.frame]}`];
      parts.push(`${I.lenses}: ${state.seen.length ? state.seen.map(s => I.lensNames[s]).join(', ') : I.none}`);
      if (state.choice) parts.push(`${I.choice}: ${I.choiceNames[state.choice]}`);
      parts.push(`${I.station} ${n(st)} · ${I.stations[st]}`);
      line.textContent = parts.join(' · ');
    }
    $$('[data-frame-row]').forEach(r => r.classList.toggle('is-current', r.dataset.frameRow === state.frame));
    const chosen = choiceStation();
    $$('[data-journey-map] [data-station]').forEach(li => { li.classList.toggle('is-current', +li.dataset.station === st); li.classList.toggle('is-chosen', chosen !== null && +li.dataset.station === chosen); });
    const you = $('[data-you-are]');
    if (you) { you.hidden = false; you.textContent = `${I.youAre} ${n(st)} — ${I.stations[st]}` + (chosen ? ` · ${I.chosen} ${n(chosen)} — ${I.stations[chosen]}` : ''); }
    const hl = cur && cur.checked;
    rows.forEach(r => r.classList.toggle('is-current', !!hl && r.dataset.where === state.frame));
  }

  // ---------- hash routing (#experience / #programme / #verify, or any id inside them) ----------
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (VIEWS.includes(h)) { setView(h, { fromHash: true }); return true; }
    const el = h && document.getElementById(h);
    const panel = el && el.closest('[data-view]');
    if (panel) { setView(panel.dataset.view, { fromHash: true }); requestAnimationFrame(() => el.scrollIntoView({ block: 'start' })); return true; }
    return false;
  }
  window.addEventListener('hashchange', fromHash);

  // ---------- initialise ----------
  $$('input[name="next-thread"]').forEach(r => { r.checked = r.value === state.choice; });
  setFrame(state.frame, { focus: false });
  openLens(state.lens);
  if (!fromHash()) setView(state.view || 'experience', { fromHash: true });
})();
