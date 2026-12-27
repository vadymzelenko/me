// Меню на телефоне
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

// Живое демо: сайт грузится в рамку только по клику
document.querySelectorAll('[data-demo]').forEach(btn => btn.addEventListener('click', () => {
  const frame = document.createElement('iframe');
  frame.src = btn.dataset.demo;
  frame.title = btn.dataset.title;
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
  const box = btn.closest('.feature').querySelector('.shot');
  box.classList.add('live');
  box.replaceChildren(frame);
  btn.remove();
  frame.focus();
}));

document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
