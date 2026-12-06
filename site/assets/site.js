// Runs in <head> so the stored theme applies before first paint.
(() => {
  const root = document.documentElement;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  const saved = store.get('theme');
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
      const light = root.dataset.theme ? root.dataset.theme === 'light' : matchMedia('(prefers-color-scheme: light)').matches;
      root.dataset.theme = light ? 'dark' : 'light';
      store.set('theme', root.dataset.theme);
    });

    const toc = document.querySelector('[data-toc]');
    if (!toc) return;
    const narrow = matchMedia('(max-width: 899px)');
    const sync = () => { toc.open = !narrow.matches; };
    sync();
    narrow.addEventListener('change', sync);
    toc.addEventListener('click', (e) => { if (narrow.matches && e.target.closest('a')) toc.open = false; });

    const links = new Map([...toc.querySelectorAll('a')].map((a) => [a.getAttribute('href').slice(1), a]));
    const sections = [...document.querySelectorAll('.sec')];
    const mark = () => {
      let current = sections[0];
      for (const s of sections) if (s.getBoundingClientRect().top <= innerHeight * 0.4) current = s;
      for (const [id, a] of links) a.toggleAttribute('data-current', id === current?.id);
    };
    mark();
    addEventListener('scroll', mark, { passive: true });
  });
})();
