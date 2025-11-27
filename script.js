// script.js
const switchEl = document.getElementById('themeSwitch');
const body = document.body;

switchEl.addEventListener('click', () => {
  if (body.classList.contains('light')) {
    body.classList.remove('light');
    body.classList.add('dark');
  } else {
    body.classList.remove('dark');
    body.classList.add('light');
  }
});
