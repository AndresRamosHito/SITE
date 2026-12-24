// Orchidarc: menu for small screens.
(() => {
  const button = document.getElementById('navtoggle');
  const links = document.getElementById('navlinks');
  if (!button || !links) return;
  const set = (open) => {
    links.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  };
  button.addEventListener('click', () => set(!links.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('open')) { set(false); button.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (!links.contains(e.target) && !button.contains(e.target)) set(false);
  });
})();
