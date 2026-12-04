const currencies = ['USD', 'INR', 'EUR', 'AUD', 'GBP', 'CNY', 'HKD', 'AED'];
const dailyCurrencies = ['USD', 'INR', 'AUD', 'GBP', 'CNY', 'HKD'];
const rateUrl = `https://api.frankfurter.dev/v2/providers/ecb/rates?base=EUR&quotes=${dailyCurrencies.join(',')}`;
const dirhamsPerDollar = 3.6725;
const maxRateAge = 7 * 24 * 60 * 60 * 1000;

// World Bank FY2027 income groups. Jersey and Guernsey use the Channel Islands classification.
const higherMarkets = new Set((
  'AD AE AG AS AT AU AW BB BE BG BH BM BN BS CA CH CL CR CW CY CZ DE DK EE ES FI FO FR GB GG GI GL GR GU GY HK HR HU IE IL IM IS IT JE JP KN KR KW KY LI LT LU LV MC MF MO MP MT NC NL NO NR NZ OM PA PF PL PR PT PW QA RO RU SA SC SE SG SI SK SM SX TC TT TW US UY VG VI'
).split(' '));
const standardMarkets = new Set((
  'AF BF BI CD CF ER ET GM GW KP LR MG ML MW MZ NE RW SD SL SO SS SY TD UG YE ' +
  'AO BD BJ BO BT CI CG CM DJ EG GH GN HN HT IN KE KH KI KG KM LA LB LS MA MM MR NA NG NI NP PG PK PS SB SN ST SZ TG TJ TL TN TZ UZ VE VU ZM ZW ' +
  'AL AM AR AZ BA BR BW BY BZ CN CO CU CV DM DO DZ EC FJ FM GA GD GE GQ GT ID IQ IR JM JO KZ LC LK LY MD ME MH MK MN MU MV MX MY PE PH PY RS SR SV TH TM TO TR TV UA VC VN WS XK ZA'
).split(' '));

// EUR includes the euro area and markets that use the euro domestically.
const euroMarkets = new Set('AD AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MC ME MF MT NL PT SI SK SM XK'.split(' '));
const localCurrencies = {
  AE: 'AED', AS: 'USD', AU: 'AUD', CN: 'CNY', EC: 'USD', FM: 'USD', GB: 'GBP', GG: 'GBP', GU: 'USD',
  HK: 'HKD', IM: 'GBP', IN: 'INR', JE: 'GBP', KI: 'AUD', MH: 'USD', MP: 'USD', NR: 'AUD', PA: 'USD',
  PR: 'USD', PW: 'USD', SV: 'USD', TC: 'USD', TL: 'USD', TV: 'AUD', US: 'USD', VG: 'USD', VI: 'USD',
};

// ECB euro foreign exchange reference rates, 4 December 2026.
const fallbackRates = {
  date: '2026-12-04',
  rates: { EUR: 1, USD: 1.0801, GBP: 0.83413, AUD: 1.6444, CNY: 7.2049, HKD: 8.4613, INR: 100.4270 },
};

export function retainerMarket(country) {
  const base = higherMarkets.has(country) ? 'USD' : standardMarkets.has(country) ? 'INR' : null;
  if (!base) return null;
  return { base, currency: euroMarkets.has(country) ? 'EUR' : localCurrencies[country] || base };
}

function freshRates(reference, now = Date.now()) {
  const date = reference?.date;
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const timestamp = Date.parse(date);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date || timestamp > now || now - timestamp > maxRateAge) return null;
  return reference;
}

export function parseEcbRates(rows, now = Date.now()) {
  if (!Array.isArray(rows)) return null;
  const latest = new Map();
  for (const row of rows) {
    if (row?.base !== 'EUR' || !dailyCurrencies.includes(row.quote) || !Number.isFinite(row.rate) || row.rate <= 0 || !freshRates(row, now)) continue;
    const rates = latest.get(row.date) || { EUR: 1 };
    rates[row.quote] = row.rate;
    latest.set(row.date, rates);
  }
  const date = [...latest.keys()].sort().reverse().find((day) => dailyCurrencies.every((currency) => latest.get(day)[currency]));
  return date ? { date, rates: latest.get(date) } : null;
}

export function retainerRate(base, currency, reference) {
  if (base === currency) return 1;
  if (base === 'USD' && currency === 'AED') return dirhamsPerDollar;
  if (!reference) return null;
  const quoteRate = currency === 'AED' ? reference.rates.USD * dirhamsPerDollar : reference.rates[currency];
  return quoteRate / reference.rates[base];
}

function initialMarket() {
  try {
    const country = new Intl.Locale(navigator.language).region;
    return retainerMarket(country) ? country : '';
  } catch {
    return '';
  }
}

function startPricing() {
  const controlsSelector = '[data-partnership-currency-controls]';
  const marketSelector = 'select[data-partnership-market-picker]';
  const currencySelector = 'select[data-partnership-currency-picker]';
  const storageKey = 'nxt-infinity-billing-market';
  const countryNames = new Intl.DisplayNames(['en-GB'], { type: 'region' });
  const marketOptions = [...new Set([...higherMarkets, ...standardMarkets])]
    .map((country) => [country, country === 'HK' ? 'Hong Kong' : countryNames.of(country)])
    .sort((left, right) => left[1].localeCompare(right[1], 'en-GB'));

  let country = initialMarket();
  let displayCurrency = '';
  let reference = freshRates(fallbackRates);
  let rateRequest;
  let ratesPending = false;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.country === '' || saved?.country === 'other' || retainerMarket(saved?.country)) country = saved.country;
    if (currencies.includes(saved?.currency)) displayCurrency = saved.currency;
  } catch {
    // Billing-market selection also works without persistent storage.
  }

  function refreshRates() {
    ratesPending = true;
    rateRequest = fetch(rateUrl, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(5000) })
      .then((response) => response.ok ? response.json() : null)
      .then((rows) => {
        const latest = parseEcbRates(rows);
        if (latest && (!reference || latest.date >= reference.date)) reference = latest;
      })
      .catch(() => {})
      .finally(() => {
        ratesPending = false;
        renderPricing();
      });
  }

  function renderPricing() {
    const controls = [...document.querySelectorAll(controlsSelector)];
    if (!controls.length) return;

    const market = retainerMarket(country);
    const currency = displayCurrency || market?.currency || 'USD';
    const availableRates = freshRates(reference);
    const usesPegOnly = market?.base === 'USD' && currency === 'AED';
    const wantsConversion = market && currency !== market.base;
    if (wantsConversion && !usesPegOnly && !rateRequest) refreshRates();

    const rate = market ? retainerRate(market.base, currency, availableRates) : null;
    const converted = wantsConversion && Number.isFinite(rate);
    const shownCurrency = converted ? currency : market?.base;
    const schedule = market?.base === 'USD' ? 'High-income market retainer.' : 'Standard retainer.';
    let note = 'Choose your billing country or market to see the monthly retainer.';
    if (country === 'other') note = 'Request an assessment for pricing in your billing market.';
    if (market) {
      const estimate = usesPegOnly ? 'Indicative conversion using the USD/AED peg.' : `Indicative conversion using ECB reference rates dated ${availableRates?.date}.`;
      const fallback = ratesPending ? `Conversion pending. Showing ${market.base} base rates.` : `Conversion unavailable. Showing ${market.base} base rates.`;
      const conversionNote = converted ? estimate : wantsConversion ? fallback : '';
      note = [schedule, conversionNote, 'Final quote depends on scope and billing market.'].filter(Boolean).join(' ');
    }

    for (const panel of controls) {
      const marketPicker = panel.querySelector(marketSelector);
      const currencyPicker = panel.querySelector(currencySelector);
      if (marketPicker.options.length === 1) {
        marketPicker.add(new Option('Other / unlisted market', 'other'));
        for (const [value, label] of marketOptions) marketPicker.add(new Option(label, value));
        for (const code of currencies) currencyPicker.add(new Option(code, code));
      }
      marketPicker.value = country;
      currencyPicker.value = currency;
      currencyPicker.disabled = !market;
      panel.querySelector('[data-partnership-currency-note]').textContent = note;
      panel.hidden = false;
    }

    for (const price of document.querySelectorAll('[data-partnership-rate]')) {
      price.hidden = !market;
      if (!market) continue;
      const formatter = new Intl.NumberFormat(shownCurrency === 'INR' ? 'en-IN' : 'en-GB', {
        style: 'currency', currency: shownCurrency, currencyDisplay: 'code', maximumFractionDigits: 0,
      });
      const amount = Number(price.dataset[market.base.toLowerCase()]) * (converted ? rate : 1);
      price.querySelector('[data-partnership-amount]').textContent = `${converted ? '≈ ' : ''}${formatter.format(amount)}`;
    }
  }

  document.addEventListener('change', (event) => {
    const picker = event.target;
    if (!(picker instanceof HTMLSelectElement)) return;
    if (picker.matches(marketSelector)) {
      country = picker.value;
      displayCurrency = '';
    } else if (picker.matches(currencySelector) && currencies.includes(picker.value)) {
      displayCurrency = picker.value;
    } else {
      return;
    }

    try {
      localStorage.setItem(storageKey, JSON.stringify({ country, currency: displayCurrency }));
    } catch {
      // The choice is still available for the current page.
    }
    renderPricing();
  });

  renderPricing();
  // Next.js can insert pricing controls via client-side navigation.
  new MutationObserver((changes) => {
    if (changes.some(({ addedNodes }) => [...addedNodes].some((node) => node instanceof Element && (node.matches(controlsSelector) || node.querySelector(controlsSelector))))) {
      renderPricing();
    }
  }).observe(document.querySelector('main'), { childList: true, subtree: true });
}

if (typeof document !== 'undefined') startPricing();
