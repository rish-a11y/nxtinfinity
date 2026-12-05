const priceSelector = '[data-market-price]';

async function detectCountry() {
  try {
    const response = await fetch('https://api.country.is/', {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(3500),
    });
    if (response.ok) {
      const { country } = await response.json();
      if (typeof country === 'string' && /^[A-Z]{2}$/.test(country)) return country;
    }
  } catch {
    // The rendered U.S. rates cover unavailable lookups.
  }
  return null;
}

function startPricing() {
  let countryLookup;

  async function renderPricing() {
    if (!document.querySelector(priceSelector)) return;
    countryLookup ??= detectCountry();
    const country = await countryLookup;
    if (!country) return;

    for (const amount of document.querySelectorAll(priceSelector)) {
      const price = JSON.parse(amount.dataset.marketPrice)[country];
      const label = price ?? 'Custom quote';
      amount.parentElement.toggleAttribute('data-quoted-market', !price);
      if (amount.textContent !== label) amount.textContent = label;
    }
  }

  // Apply the same lookup when Next.js inserts pricing after client-side navigation.
  const observer = new MutationObserver((records) => {
    const hasNewPricing = records.some(({ addedNodes }) => [...addedNodes].some((node) =>
      node instanceof Element && (node.matches(priceSelector) || node.querySelector(priceSelector)),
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
