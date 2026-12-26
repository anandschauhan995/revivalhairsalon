const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

const tabs = [...document.querySelectorAll('[data-tab]')];
tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(t => {
  const on = t === tab;
  t.setAttribute('aria-selected', on);
  document.getElementById('panel-' + t.dataset.tab).hidden = !on;
})));

const form = document.getElementById('bookForm');
const now = new Date();
form.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(form);
  const lines = ['Hello Revival Salon, I want to book an appointment.',
    'Name: ' + f.get('name'), 'Service: ' + f.get('service'),
    'Date: ' + f.get('date').split('-').reverse().join('-'), 'Time: ' + f.get('time')];
  if (f.get('note').trim()) lines.push('Note: ' + f.get('note').trim());
  window.open('https://wa.me/919460814815?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
});
document.getElementById('year').textContent = now.getFullYear();
