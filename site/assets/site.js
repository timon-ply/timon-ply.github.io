// Loaded in <head> so a stored theme applies before first paint.
(() => {
  const root = document.documentElement;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* unavailable */ } } };
  const saved = store.get('theme');
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  document.addEventListener('DOMContentLoaded', () => {
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];

    // Theme: cross-fade where the browser can.
    $('[data-theme-toggle]')?.addEventListener('click', () => {
      const light = root.dataset.theme ? root.dataset.theme === 'light' : matchMedia('(prefers-color-scheme: light)').matches;
      const apply = () => { root.dataset.theme = light ? 'dark' : 'light'; store.set('theme', root.dataset.theme); };
      if (document.startViewTransition && !calm.matches) document.startViewTransition(apply); else apply();
    });

    // Language menu: closes on outside click and Escape.
    const menu = $('[data-menu]');
    if (menu) {
      document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
    }

    for (const btn of $$('[data-copy]')) {
      btn.addEventListener('click', async () => {
        const label = $('span', btn);
        const before = label.textContent;
        try { await navigator.clipboard.writeText(btn.dataset.copy); label.textContent = btn.dataset.done; setTimeout(() => { label.textContent = before; }, 1600); } catch { /* clipboard refused */ }
      });
    }

    // Screenshots: arrows scroll the rail, a click opens the large view.
    const rail = $('[data-shots] ul');
    if (rail) {
      const step = (dir) => rail.scrollBy({ left: dir * Math.max(240, rail.clientWidth * 0.7), behavior: calm.matches ? 'auto' : 'smooth' });
      const prev = $('[data-shots-prev]'); const next = $('[data-shots-next]');
      prev.addEventListener('click', () => step(-1));
      next.addEventListener('click', () => step(1));
      const ends = () => { prev.disabled = rail.scrollLeft < 4; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4; };
      rail.addEventListener('scroll', ends, { passive: true });
      addEventListener('resize', ends);
      ends();

      const box = $('[data-lightbox]');
      const big = $('img', box);
      const shots = $$('[data-shot] img', rail);
      let at = 0;
      const show = (i) => { at = (i + shots.length) % shots.length; big.src = shots[at].src; big.alt = shots[at].alt; };
      for (const b of $$('[data-shot]', rail)) b.addEventListener('click', () => { show(Number(b.dataset.shot)); box.showModal(); });
      $('[data-lb-prev]', box).addEventListener('click', () => show(at - 1));
      $('[data-lb-next]', box).addEventListener('click', () => show(at + 1));
      $('[data-lb-close]', box).addEventListener('click', () => box.close());
      box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
      box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
    }

    // Documents: contents, reading progress, and language links that keep the section.
    const bar = $('[data-progress]');
    const toc = $('[data-toc]');
    const narrow = matchMedia('(max-width: 899px)');
    if (toc) {
      const sync = () => { toc.open = !narrow.matches; };
      sync();
      narrow.addEventListener('change', sync);
      toc.addEventListener('click', (e) => { if (narrow.matches && e.target.closest('a')) toc.open = false; });
    }
    const links = new Map($$('a', toc ?? document.createElement('i')).map((a) => [a.getAttribute('href').slice(1), a]));
    const secs = $$('.sec');
    if (!bar && !secs.length) return;
    const langLinks = $$('[data-lang-link]').map((a) => [a, a.getAttribute('href').split('#')[0]]);
    const onScroll = () => {
      if (bar) bar.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight))})`;
      let current = null;
      for (const s of secs) if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = s;
      for (const [id, a] of links) a.toggleAttribute('data-current', id === (current ?? secs[0])?.id);
      for (const [a, base] of langLinks) a.setAttribute('href', current ? `${base}#${current.id}` : base);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
  });
})();
