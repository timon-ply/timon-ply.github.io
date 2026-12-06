// Contents: open on wide screens, collapsed on narrow ones; marks the section in view.
(() => {
  const toc = document.querySelector('[data-toc]');
  if (!toc) return;
  const narrow = matchMedia('(max-width: 899px)');
  const sync = () => { toc.open = !narrow.matches; };
  sync();
  narrow.addEventListener('change', sync);
  toc.addEventListener('click', (e) => { if (narrow.matches && e.target.closest('a')) toc.open = false; });

  const links = new Map([...toc.querySelectorAll('a')].map((a) => [a.getAttribute('href').slice(1), a]));
  const heads = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const mark = () => {
    let current = heads[0];
    for (const h of heads) if (h.getBoundingClientRect().top <= innerHeight * 0.35) current = h;
    for (const [id, a] of links) a.toggleAttribute('data-current', id === current?.id);
  };
  mark();
  addEventListener('scroll', mark, { passive: true });
})();
