const storageKey = 'nxt-infinity-pricing-market';
const priceSelector = '[data-market-price]';
const pickerSelector = '[data-market-picker]';

function startPricing() {
  let market;
  try {
    market = localStorage.getItem(storageKey);
  } catch {
    // Pricing still works when storage is unavailable.
  }

  function renderPricing() {
    const pickers = [...document.querySelectorAll(pickerSelector)];
    if (!pickers.length) return;

    const options = [...pickers[0].options];
    const selected = options.some((option) => option.value === market) ? market : options[0]?.value;
    if (!selected) return;

    for (const picker of pickers) {
      picker.value = selected;
      picker.closest('[data-market-controls]').hidden = false;
    }

    for (const amount of document.querySelectorAll(priceSelector)) {
      const price = JSON.parse(amount.dataset.marketPrice)[selected];
      if (price && amount.textContent !== price) amount.textContent = price;
    }
  }

  document.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLSelectElement) || !event.target.matches(pickerSelector)) return;
    market = event.target.value;
    try {
      localStorage.setItem(storageKey, market);
    } catch {
      // Still apply the selection to the current page.
    }
    renderPricing();
  });

  // The same script serves static pages and Next.js client-side navigation.
  const pricingContent = `${priceSelector}, ${pickerSelector}`;
  const observer = new MutationObserver((records) => {
    const hasNewPricing = records.some(({ addedNodes }) => [...addedNodes].some((node) =>
      node instanceof Element && (node.matches(pricingContent) || node.querySelector(pricingContent)),
    ));
    if (hasNewPricing) renderPricing();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  renderPricing();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startPricing, { once: true });
} else {
  startPricing();
}
