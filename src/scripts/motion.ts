const root = document.documentElement;
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
});
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());

// Atravessar a porta: abre, a luz toma a tela e só então a página muda.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll<HTMLAnchorElement>('[data-door]').forEach((door) => {
  door.addEventListener('click', (e) => {
    if (calm.matches || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (document.querySelector('.crossing-light')) return;
    const box = door.getBoundingClientRect();
    const light = document.createElement('div');
    light.className = 'crossing-light';
    light.style.setProperty('--x', `${box.left + box.width / 2}px`);
    light.style.setProperty('--y', `${box.top + box.height * 0.6}px`);
    door.classList.add('crossing');
    document.body.append(light);
    setTimeout(() => {
      try { sessionStorage.setItem('door', '1'); } catch {}
      location.href = door.href;
    }, 430);
  });
});
// Ao voltar pelo navegador, a página pode ser restaurada ainda coberta de luz.
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  document.querySelector('.crossing-light')?.remove();
  document.querySelector('.crossing')?.classList.remove('crossing');
});

// Blocos com .reveal sobem de leve ao entrar na tela; o CSS cuida da transição.
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  seen.unobserve(e.target);
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => seen.observe(el));
