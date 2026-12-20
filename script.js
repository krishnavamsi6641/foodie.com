'use strict';
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
});

// Menu data: edit dishes here
const menu = {
  starters: [
    { name: 'Charred cabbage', desc: 'Brown butter, hazelnuts, pickled chilli.', price: '$9', veg: true },
    { name: 'Wood-oven flatbread', desc: 'Whipped feta, thyme, olive oil.', price: '$8', veg: true },
    { name: 'Smoked prawns', desc: 'Garlic, lime, curry leaf.', price: '$13' }
  ],
  mains: [
    { name: 'Fire-roasted cauliflower', desc: 'Tahini, pomegranate, herb salad.', price: '$19', veg: true },
    { name: 'Whole grilled fish', desc: 'Catch of the day, lemon, green chutney.', price: '$28' },
    { name: 'Oak-grilled lamb ribs', desc: 'Pepper glaze, yogurt, flatbread.', price: '$26' }
  ],
  desserts: [
    { name: 'Smoked honey cake', desc: 'Whipped cream, toasted walnuts.', price: '$9', veg: true },
    { name: 'Charred pineapple', desc: 'Coconut sorbet, chilli salt.', price: '$8', veg: true }
  ]
};
const list = document.getElementById('dishes');
const tabs = document.querySelectorAll('.tabs button');
function showCategory(cat) {
  list.replaceChildren();
  menu[cat].forEach((d) => {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = d.name;
    if (d.veg) { const t = document.createElement('span'); t.className = 'tag'; t.textContent = 'Vegetarian'; name.append(t); }
    const price = Object.assign(document.createElement('span'), { className: 'price', textContent: d.price });
    const desc = Object.assign(document.createElement('p'), { className: 'desc', textContent: d.desc });
    li.append(name, price, desc);
    list.append(li);
  });
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.cat === cat)));
}
tabs.forEach((t) => t.addEventListener('click', () => showCategory(t.dataset.cat)));
showCategory('starters');

// Reservation form: validate, then open the visitor's email app
const EMAIL_TO = 'hello@example.com'; // change to your address
const form = document.getElementById('reserve-form');
const status = document.getElementById('form-status');
const today = new Date().toISOString().split('T')[0];
form.elements.date.min = today;

function setError(input, msg) {
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  input.parentElement.querySelector('.error').textContent = msg;
  return !msg;
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, email, date, time, guests } = form.elements;
  const results = [
    setError(name, name.value.trim() ? '' : 'Enter your name.'),
    setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? '' : 'Enter a valid email address.'),
    setError(date, date.value && date.value >= today ? '' : 'Choose a date from today onward.'),
    setError(guests, guests.value >= 1 && guests.value <= 12 ? '' : 'Enter 1 to 12 guests.')
  ];
  if (results.includes(false)) { status.textContent = ''; return; }
  const subject = encodeURIComponent(`Reservation: ${date.value} at ${time.value}, ${guests.value} guests`);
  const body = encodeURIComponent(`Name: ${name.value}\nEmail: ${email.value}\nDate: ${date.value}\nTime: ${time.value}\nGuests: ${guests.value}`);
  window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
  status.textContent = 'Request ready. Send it from your email app and we will confirm shortly.';
  form.reset();
  guests.value = 2;
});
