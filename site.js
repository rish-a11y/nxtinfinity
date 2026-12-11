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

// Optional first-party integration point. No storage, network request or success event.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-cta], a[data-enquiry]');
  if (!link) return;
  document.dispatchEvent(new CustomEvent('nxt:enquiry', {
    detail: {
      action: link.dataset.enquiry ? 'mailto_click' : 'cta_click',
      intent: link.dataset.enquiry || (link.dataset.cta === 'request' ? 'assessment' : 'general'),
      path: location.pathname,
    },
  }));
});
