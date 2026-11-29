/* Long Exposure — progressive enhancement only. Every page reads fully without this file. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = (fn, opts) => ('IntersectionObserver' in window ? new IntersectionObserver(fn, opts) : null);

  // Header: solid once scrolled, hides on the way down, returns on the way up.
  const hd = $('[data-header]');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    if (hd) {
      hd.classList.toggle('is-solid', y > 24);
      hd.classList.toggle('is-hidden', y > 400 && y > lastY && !document.body.classList.contains('menu-open') && !hd.contains(document.activeElement));
    }
    lastY = y;
  };
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  // Menu
  const btn = $('[data-menu]'), nav = $('#site-nav');
  if (btn && nav) {
    const label = $('span', btn);
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      label.textContent = open ? label.dataset.close : label.dataset.open;
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn.focus(); } });
    $$('a', nav).forEach(a => a.addEventListener('click', () => set(false)));
    matchMedia('(min-width: 761px)').addEventListener('change', (m) => m.matches && set(false));
  }

  // Home hero: scrolling advances the exposure — trails turn, the words gain weight.
  const hx = $('[data-hx]');
  if (hx && !reduce) {
    let raf = 0;
    const upd = () => { raf = 0; const p = Math.min(1, Math.max(0, scrollY / (hx.offsetHeight * .7))); hx.style.setProperty('--p', p.toFixed(3)); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    upd();
  }

  // Modes and reveals: light arrives when the element enters.
  const seen = io((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
  $$('.mode').forEach(m => (seen && !reduce) ? seen.observe(m) : m.classList.add('is-in'));
  if (seen && !reduce) {
    $$('.ch, .b-cards, .b-gallery, .arch__i, .tl__list li, .room').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); seen.observe(el); }
    });
  }

  // Index plates follow the pointer horizontally (desktop only).
  if (!reduce && matchMedia('(hover: hover) and (min-width: 900px)').matches) {
    $$('.ix__a').forEach(a => {
      const pl = $('.ix__plate', a);
      if (!pl) return;
      a.addEventListener('pointermove', (e) => { const r = a.getBoundingClientRect(); pl.style.left = Math.min(r.width - pl.offsetWidth - 20, Math.max(200, e.clientX - r.left + 40)) + 'px'; pl.style.right = 'auto'; });
    });
  }

  // Work register filters (state kept in ?filter=)
  const filters = $('[data-filters]');
  if (filters) {
    const rows = $$('[data-index] > li');
    const status = $('[data-filter-status]'), empty = $('[data-empty]');
    const apply = (key, push) => {
      let n = 0;
      rows.forEach(r => { const show = key === 'all' || r.dataset.tags.split(' ').includes(key); r.hidden = !show; if (show) n++; });
      $$('button', filters).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === key)));
      if (status) status.textContent = `Showing ${n} of ${status.dataset.total}`;
      if (empty) empty.hidden = n > 0;
      if (push) { const u = new URL(location.href); key === 'all' ? u.searchParams.delete('filter') : u.searchParams.set('filter', key); history.replaceState(null, '', u); }
    };
    filters.addEventListener('click', (e) => { const b = e.target.closest('[data-filter]'); if (b) apply(b.dataset.filter, true); });
    const initial = new URLSearchParams(location.search).get('filter');
    apply(initial && $(`[data-filter="${CSS.escape(initial)}"]`, filters) ? initial : 'all', false);
  }

  // Case: progress bar + active chapter
  const bar = $('[data-progress]'), article = $('.case');
  if (bar && article) {
    const upd = () => { const r = article.getBoundingClientRect(); const total = r.height - innerHeight; bar.style.transform = `scaleX(${total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1})`; };
    upd(); addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd);
  }
  const toc = $$('[data-toc]');
  if (toc.length) {
    const map = new Map(toc.map(a => [a.dataset.toc, a]));
    const o = io((es) => es.forEach(en => { if (en.isIntersecting) { toc.forEach(a => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); }); const a = map.get(en.target.id); if (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'true'); } } }), { rootMargin: '-30% 0px -60% 0px' });
    if (o) $$('.ch').forEach(s => o.observe(s));
  }

  // Emaa: the spotlight follows the reader
  const spot = $('[data-spot]');
  if (spot && !reduce) {
    spot.addEventListener('pointermove', (e) => { const r = spot.getBoundingClientRect(); spot.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); spot.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); });
  }

  // Mishkah: a running timecode (decorative; aria-hidden)
  const tc = $('[data-tc]');
  if (tc && !reduce) {
    const t0 = performance.now();
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => { const ms = performance.now() - t0; const f = Math.floor(ms / 1000 * 24); tc.textContent = `00:${pad(Math.floor(f / 1440) % 60)}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`; requestAnimationFrame(tick); };
    tick();
  }

  // Hirfatna calendar (ARIA tabs)
  $$('[data-calendar]').forEach(cal => {
    const tabs = $$('[data-cal]', cal), panels = $$('[data-cal-panel]', cal);
    const select = (m, focus) => {
      tabs.forEach(t => { const on = t.dataset.cal === m; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
      panels.forEach(p => p.classList.toggle('is-active', p.dataset.calPanel === m));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t.dataset.cal, false));
      t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length].dataset.cal, true); } });
    });
    select(tabs[0].dataset.cal, false);
  });

  // Saudi Fashion Workshop: SEE / KNOW / ASK practice. Without JS the answers stay in <details>.
  $$('[data-ska] .ska__item').forEach(item => {
    const fb = $('[data-ska-fb]', item), why = $('.ska__ans p', item);
    item.addEventListener('change', (e) => {
      if (!e.target.matches('input[type=radio]')) return;
      const right = e.target.value === item.dataset.answer;
      item.classList.add('is-answered');
      item.classList.toggle('is-right', right); item.classList.toggle('is-wrong', !right);
      fb.textContent = (right ? 'Yes — ' : `Not quite: this one is ${item.dataset.answer}. `) + why.textContent.replace(/^[A-Z]+\.\s*/, '');
    });
  });

  // Wijhat journey stepper
  $$('[data-journey]').forEach(j => {
    const btns = $$('[data-step]', j), states = $$('[data-state]', j), descs = $$('[data-desc]', j);
    const goTo = (i) => {
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.step === String(i))));
      states.forEach(s => s.hidden = s.dataset.state !== String(i));
      descs.forEach(d => d.classList.toggle('js-hide', d.dataset.desc !== String(i)));
    };
    btns.forEach(b => b.addEventListener('click', () => goTo(b.dataset.step)));
  });
})();
