const button = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  button.firstChild.nodeValue = open ? 'Close' : 'Menu';
  nav.classList.toggle('is-open', open);
}
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { setMenu(false); button.focus(); }
});
