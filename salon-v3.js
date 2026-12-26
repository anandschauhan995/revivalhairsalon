const $ = id => document.getElementById(id);
const boxes = [...document.querySelectorAll('.panel input')];
const looks = [...document.querySelectorAll('[data-look]')];
const tabs = [...document.querySelectorAll('[role=tab]')];

const showTab = tab => tabs.forEach(t => {
  const on = t === tab;
  t.setAttribute('aria-selected', on);
  t.tabIndex = on ? 0 : -1;
  $(t.getAttribute('aria-controls')).hidden = !on;
});
tabs.forEach((t, i) => {
  t.addEventListener('click', () => showTab(t));
  t.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    showTab(next);
    next.focus();
  });
});

const isOn = el => el.type === 'checkbox' ? el.checked : el.getAttribute('aria-pressed') === 'true';
const nameOf = el => el.dataset.look || el.value;
const setOn = (el, on) => { if (el.type === 'checkbox') el.checked = on; else el.setAttribute('aria-pressed', on); };
const chosen = () => [...looks, ...boxes].filter(isOn);

function render() {
  const list = chosen();
  $('picked').replaceChildren(...list.map(el => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = nameOf(el);
    b.setAttribute('aria-label', 'Remove ' + nameOf(el));
    b.addEventListener('click', () => { setOn(el, false); render(); });
    return b;
  }));
  if (!list.length) $('picked').textContent = 'No services chosen yet. You can also just send a date and time.';
  $('barbook').textContent = list.length ? `Book ${list.length} on WhatsApp` : 'Book on WhatsApp';
}
boxes.forEach(b => b.addEventListener('change', render));
looks.forEach(b => {
  setOn(b, false);
  b.addEventListener('click', () => { setOn(b, !isOn(b)); render(); });
});
render();

const now = new Date();
$('date').min = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const items = chosen().map(nameOf), note = $('note').value.trim();
  const lines = ['Hello Revival Salon, I want to book an appointment.', 'Name: ' + $('name').value.trim(),
    'Date: ' + $('date').value.split('-').reverse().join('-'), 'Time: ' + $('time').value];
  if (items.length) lines.push('Services: ' + items.join(', '), 'Please tell me the price.');
  if (note) lines.push('Note: ' + note);
  window.open('https://wa.me/919460814815?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
});
