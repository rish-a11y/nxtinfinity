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

// Opt-in Google Analytics. Keep enquiry details out of telemetry.
(() => {
  const id = ''; // Enable only after assigning the NXT Infinity GA4 web stream.
  if (!/^G-[A-Z0-9]+$/.test(id)) return;
  const preference = 'nxt-analytics-v1';
  const saved = () => {
    try {
      const choice = JSON.parse(localStorage.getItem(preference));
      if (choice && choice.until > Date.now() && typeof choice.accept === 'boolean') return choice.accept;
    } catch {}
    return null;
  };
  const footer = document.querySelector('.footer-bottom div');
  if (footer) {
    footer.style.flexWrap = 'wrap';
    footer.parentElement.style.flexWrap = 'wrap';
  }
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.textContent = 'Cookie settings';
  settings.style.cssText = 'font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0;';
  footer?.append(settings);
  const panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.style.cssText = 'position:fixed;bottom:12px;right:12px;width:min(390px,calc(100% - 24px));z-index:9999;background:#fff;color:#171717;border:1px solid #ccc;box-shadow:0 4px 24px #0001;padding:18px;font:14px/1.45 Arial,sans-serif;text-align:left;max-height:80vh;overflow:auto';
  panel.innerHTML = '<strong>Analytics cookies</strong><p style="margin:8px 0 14px">May we use Google Analytics to understand which pages people visit and when they click an enquiry link? <a style="text-decoration:underline;color:inherit" href="/privacy/">Privacy policy</a></p>';
  document.body.append(panel);
  const initial = saved();
  panel.hidden = initial !== null;
  let active = false;
  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:location.origin + location.pathname,
      page_referrer:/^https?:/.test(document.referrer) ? new URL(document.referrer).origin : '',
      cookie_domain:location.hostname, cookie_expires:15552000
    });
    const tracker = document.createElement('script');
    tracker.async = true;
    tracker.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tracker);
    document.addEventListener('click', event => {
      if (!active || !event.target.closest('main .pages-contact a[href^="mailto:"]')) return;
      gtag('event', 'enquiry_click', {enquiry_type:location.pathname.startsWith('/assessment/') ? 'assessment' : 'general'});
    });
  }
  for (const accept of [false,true]) {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.style.cssText = 'border:1px solid currentColor;padding:9px 14px;margin-right:8px;background:white;color:#171717;font:inherit;cursor:pointer';
    choice.textContent = accept ? 'Accept' : 'Decline';
    choice.addEventListener('click', () => {
      try { localStorage.setItem(preference,JSON.stringify({accept,until:Date.now()+15552000000})); } catch {}
      panel.hidden = true;
      if (accept) start();
      else if (active) {
        active = false;
        window['ga-disable-' + id] = true;
        for (const name of ['_ga','_ga_' + id.slice(2)]) {
          document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
          document.cookie = name + '=; Max-Age=0; Path=/';
        }
        location.reload();
      }
    });
    panel.append(choice);
  }
  settings.addEventListener('click', () => { panel.hidden = false; panel.querySelector('button').focus(); });
  if (initial === true) start();
})();
