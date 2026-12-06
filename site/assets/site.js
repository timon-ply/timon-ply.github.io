// Loaded in <head> so a stored theme applies before first paint.
(() => {
  const root = document.documentElement;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* unavailable */ } } };
  const saved = store.get('theme');
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
      const light = root.dataset.theme ? root.dataset.theme === 'light' : matchMedia('(prefers-color-scheme: light)').matches;
      root.dataset.theme = light ? 'dark' : 'light';
      store.set('theme', root.dataset.theme);
    });

    for (const btn of document.querySelectorAll('[data-copy]')) {
      btn.addEventListener('click', async () => {
        const label = btn.querySelector('span');
        const before = label.textContent;
        try { await navigator.clipboard.writeText(btn.dataset.copy); label.textContent = btn.dataset.done; setTimeout(() => { label.textContent = before; }, 1600); } catch { /* clipboard refused */ }
      });
    }

    const bar = document.querySelector('[data-progress]');
    const toc = document.querySelector('[data-toc]');
    const narrow = matchMedia('(max-width: 899px)');
    if (toc) {
      const sync = () => { toc.open = !narrow.matches; };
      sync();
      narrow.addEventListener('change', sync);
      toc.addEventListener('click', (e) => { if (narrow.matches && e.target.closest('a')) toc.open = false; });
    }
    const links = new Map([...(toc?.querySelectorAll('a') ?? [])].map((a) => [a.getAttribute('href').slice(1), a]));
    const secs = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    const onScroll = () => {
      if (bar) bar.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))})`;
      let current = secs[0];
      for (const s of secs) if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = s;
      for (const [id, a] of links) a.toggleAttribute('data-current', id === current?.id);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
  });
})();
