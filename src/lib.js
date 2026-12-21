export const hasAmount = (value) => typeof value === 'number' && Number.isFinite(value);

export function money(value, currency = 'USD', {whole = false} = {}) {
  if (!hasAmount(value)) return 'Not verified';
  const text = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
  return whole ? text.replace(/\.00$/, '') : text;
}

export const minorUnits = (currency) => new Intl.NumberFormat('en-US', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits;

const roundTo = (value, currency) => { const factor = 10 ** minorUnits(currency); return Math.round(value * factor) / factor; };

export function currencyName(currency) {
  try { return new Intl.DisplayNames(['en'], { type: 'currency' }).of(currency); } catch { return currency; }
}

// Rates are units of `currency` per US dollar. Rows paid in the chosen currency keep their exact original amount.
export function convertUsd(value, currency = 'USD', rates = {}) {
  if (!hasAmount(value)) return null;
  const rate = currency === 'USD' ? 1 : rates[currency];
  return hasAmount(rate) ? roundTo(value * rate, currency) : null;
}

export function rowValue(row, currency = 'USD', rates = {}) {
  if (!hasAmount(row.amount)) return null;
  if (row.currency === currency) return row.amount;
  return convertUsd(row.currency === 'USD' ? row.amount : row.usdAmount, currency, rates);
}

export function convertedTotal(rows, currency = 'USD', rates = {}) {
  const factor = 10 ** minorUnits(currency);
  return rows.reduce((sum, row) => {
    const value = rowValue(row, currency, rates);
    if (value === null) return sum;
    if (row.status === 'paid') return sum + Math.round(value * factor);
    if (row.status === 'refunded') return sum - Math.round(value * factor);
    return sum;
  }, 0) / factor;
}

export function dateLabel(value, compact = false) {
  if (!value) return 'Date not recorded';
  if (/^\d{4}$/.test(value)) return value;
  if (/^\d{4}-\d{2}$/.test(value)) return new Date(`${value}-01T12:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', { month: 'short', ...(compact ? {} : {day: 'numeric'}), year: 'numeric' });
}

export function settledTotal(rows, currency = 'USD') {
  return rows.reduce((sum, row) => {
    if (row.currency !== currency || !hasAmount(row.amount)) return sum;
    if (row.status === 'paid') return sum + Math.round(row.amount * 100);
    if (row.status === 'refunded') return sum - Math.round(row.amount * 100);
    return sum;
  }, 0) / 100;
}

export function safeUrl(value) {
  if (!value) return null;
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; } catch { return null; }
}

export const VISITS_URL = 'https://visits.apoorvdarshan.com/v1/uopeople-journey';

export const formatVisits = (n) => new Intl.NumberFormat('en-US').format(n) + (n === 1 ? ' visitor' : ' visitors');

// Public visitor count, only on the deployed site. A browser is counted (POST) at most once a day and otherwise only
// reads the count (GET); blocked storage also reads, so it cannot inflate the number. Any failure shows nothing.
export function loadVisits(onCount, {env = globalThis, today = new Date().toISOString().slice(0, 10)} = {}) {
  try {
    const {protocol, hostname} = env.location;
    if (protocol !== 'https:' || /^(localhost|127\.|\[::1\])/.test(hostname)) return Promise.resolve();
  } catch { return Promise.resolve(); }
  let counted = true;
  try { counted = env.localStorage.getItem('uopeople-journey:visit-day') === today; } catch {}
  return Promise.resolve()
    .then(() => env.fetch(VISITS_URL, {method: counted ? 'GET' : 'POST', headers: {accept: 'application/json'}}))
    .then(response => response.ok ? response.json() : null)
    .then(body => {
      if (!(typeof body?.visits === 'number' && body.visits > 0)) return;
      try { env.localStorage.setItem('uopeople-journey:visit-day', today); } catch {}
      onCount(body.visits);
    })
    .catch(() => {});
}

export function exportCsv(rows) {
  const quote = (value) => {
    let text = String(value ?? '');
    if (/^[=+@\t\r]/.test(text) || (/^-/.test(text) && !/^-\d+(\.\d+)?$/.test(text))) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
  };
  const entries = [['Date', 'Expense', 'Provider', 'Category', 'Amount', 'Currency', 'Amount (USD)', 'Status', 'Source', 'Note'], ...rows.map(row => [row.date, row.label, row.provider, row.category, row.amount, row.currency, row.currency === 'USD' ? row.amount : row.usdAmount, row.status, row.source, row.note])];
  const blob = new Blob(['\uFEFF' + entries.map(row => row.map(quote).join(',')).join('\r\n')], {type: 'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'apoorv-uopeople-expenses.csv';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
