'use strict';

const el = id => document.getElementById(id);
const storageKey = 'mx-isr-neto.language';
const stateKey = 'mx-isr-neto.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  direction: 'grossToNet',
  period: 'monthly',
  taxYear: '2026',
  zone: 'general',
  amountCents: 1_500_000, // $15,000.00 MXN real sample
  integrationBps: 10493,
  exemptArt36: true
});

let state = loadState();
let activeMobileTab = 'calc';
let activeRightTab = 'breakdown';
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function periodLabelText(period, t) {
  if (period === 'quincenal') return t.periodQuincenal;
  if (period === 'semanal') return t.periodSemanal;
  return t.periodMonthly;
}

function periodPillText(period, taxYear, t) {
  const tpl = period === 'quincenal'
    ? t.pillPeriodQuincenal
    : period === 'semanal'
      ? t.pillPeriodSemanal
      : t.pillPeriodMonthly;
  return tpl.replace('{year}', taxYear);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  el('printTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'mx-isr-neto', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

async function copyTextWithFallback(text, okMsg, failMsg) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? okMsg : failMsg);
  } catch {
    showToast(failMsg);
  }
}

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const code = currentLang();
    const t = messages[code];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    await copyTextWithFallback(summary, t.shareCopied, t.shareFailed);
  };
}

function syncTabs() {
  const isDesktop = window.matchMedia('(min-width: 920px)').matches;
  for (const btn of document.querySelectorAll('[data-tab]')) {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === activeMobileTab));
  }
  for (const btn of document.querySelectorAll('[data-right-tab]')) {
    btn.setAttribute('aria-selected', String(btn.dataset.rightTab === activeRightTab));
  }
  if (isDesktop) {
    el('panelCalc').classList.add('is-active');
    el('panelBreakdown').classList.toggle('is-active', activeRightTab === 'breakdown');
    el('panelTable').classList.toggle('is-active', activeRightTab === 'table');
  } else {
    el('panelCalc').classList.toggle('is-active', activeMobileTab === 'calc');
    el('panelBreakdown').classList.toggle('is-active', activeMobileTab === 'breakdown');
    el('panelTable').classList.toggle('is-active', activeMobileTab === 'table');
  }
}

function renderIsrTable(res, t) {
  const tbody = el('isrTableBody');
  const activeTier = res.isrTier.tier;
  const rows = [];
  for (const row of res.table) {
    const tr = document.createElement('tr');
    if (row.tier === activeTier) tr.className = 'is-active';
    const c1 = document.createElement('td');
    c1.textContent = String(row.tier);
    const c2 = document.createElement('td');
    c2.textContent = formatMxn(row.lower);
    const c3 = document.createElement('td');
    c3.textContent = row.upper === Infinity ? t.thUpward : formatMxn(row.upper);
    const c4 = document.createElement('td');
    c4.textContent = formatMxn(row.fixed);
    const c5 = document.createElement('td');
    c5.textContent = (row.rateBps / 100).toFixed(2) + '%';
    tr.append(c1, c2, c3, c4, c5);
    rows.push(tr);
  }
  tbody.replaceChildren(...rows);
  el('tableSub').textContent = t.tableSub
    .replace('{year}', res.config.taxYear)
    .replace('{period}', periodLabelText(res.config.period, t));
}

let invalidAmount = null;
function render() {
  const code = currentLang();
  const t = messages[code];
  const res = evaluatePayroll(state);
  state = res.config;

  // Law review overdue yellow banner (R130)
  el('lawReviewBanner').hidden = !isLawReviewOverdue(new Date());

  // Button pressed states
  for (const btn of document.querySelectorAll('[data-dir]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.dir === state.direction));
  }
  for (const btn of document.querySelectorAll('[data-year]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.year === state.taxYear));
  }
  for (const btn of document.querySelectorAll('[data-period]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.period === state.period));
  }
  for (const btn of document.querySelectorAll('[data-zone]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.zone === state.zone));
  }

  const yrParams = YEAR_PARAMS[state.taxYear];
  el('zoneGeneralBtn').textContent = t.zoneGeneral.replace('{smg}', formatMxn(yrParams.smgDailyCents));
  el('zoneZlfnBtn').textContent = t.zoneZlfn.replace('{smg}', formatMxn(yrParams.smgZlfnDailyCents));
  el('factorSelect').value = String(state.integrationBps);
  el('art36ToggleBtn').setAttribute('aria-pressed', String(state.exemptArt36));

  el('amountLabel').textContent = state.direction === 'netToGross' ? t.amountLabelNet : t.amountLabelGross;
  const amountInput = el('amountInput');
  if (document.activeElement !== amountInput) {
    amountInput.value = invalidAmount ?? centsToMxn(state.amountCents).toFixed(2);
  }

  const pillStr = periodPillText(state.period, state.taxYear, t);
  el('statusPill').textContent = pillStr;
  el('compactPeriodPill').textContent = pillStr;

  const isReverse = state.direction === 'netToGross';
  const mainLabel = isReverse ? t.heroNetToGross : t.heroGrossToNet;
  const error = invalidAmount !== null ? 'amount' : res.error;
  amountInput.setAttribute('aria-invalid', String(Boolean(error)));
  el('amountError').hidden = !error;
  for (const id of ['copySummary','exportCsvBtn','printBtn']) el(id).disabled = Boolean(error);
  if (error) {
    const message = error === 'cap'
      ? t.capError.replace('{gross}', formatMxn(res.maxGrossCents)).replace('{net}', formatMxn(res.maxNetCents))
      : error === 'gap' ? t.gapError : t.invalidAmount;
    el('amountError').textContent = el('heroSub').textContent = message;
    el('heroLabel').textContent = el('compactLabel').textContent = mainLabel;
    for (const id of ['heroOutput','compactOutput','compactMeta','bdGrossVal','bdIsrVal','bdImssVal',
      'bdNetVal','subsidioPill','imssFlagPill','tableSub']) el(id).textContent = '—';
    for (const node of document.querySelectorAll('#panelBreakdown [id^="val"]')) node.textContent = '—';
    for (const id of ['barNet','barIsr','barImss']) el(id).style.width = '0%';
    el('isrTableBody').replaceChildren();
    syncTabs();
    return;
  }
  el('amountError').textContent = '';
  const mainValue = formatMxn(isReverse ? res.grossCents : res.netCents);
  el('heroLabel').textContent = mainLabel;
  el('heroOutput').textContent = mainValue;
  el('compactLabel').textContent = isReverse ? t.heroNetToGross : t.compactNetLabel;
  el('compactOutput').textContent = mainValue;
  el('compactMeta').textContent = t.compactMeta
    .replace('{isr}', formatMxn(res.isrNetCents))
    .replace('{imss}', formatMxn(res.imss.totalCents));

  const rateStr = res.effectiveTaxRatePct.toFixed(1);
  if (isReverse) {
    el('heroSub').textContent = t.heroSubNet
      .replace('{target}', formatMxn(res.targetNetCents ?? state.amountCents))
      .replace('{ded}', formatMxn(res.totalDeductionsCents))
      .replace('{rate}', rateStr);
  } else {
    el('heroSub').textContent = t.heroSubGross
      .replace('{gross}', formatMxn(res.grossCents))
      .replace('{ded}', formatMxn(res.totalDeductionsCents))
      .replace('{rate}', rateStr);
  }

  // Proportional bar
  const totalG = res.grossCents > 0 ? res.grossCents : 1;
  const netPct = res.grossCents > 0 ? Math.max(0, (res.netCents / totalG) * 100) : 100;
  const isrPct = res.grossCents > 0 ? (res.isrNetCents / totalG) * 100 : 0;
  const imssPct = res.grossCents > 0 ? (res.imss.totalCents / totalG) * 100 : 0;
  el('barNet').style.width = netPct.toFixed(2) + '%';
  el('barIsr').style.width = isrPct.toFixed(2) + '%';
  el('barImss').style.width = imssPct.toFixed(2) + '%';

  el('bdGrossVal').textContent = formatMxn(res.grossCents);
  el('bdIsrVal').textContent = formatMxn(res.isrNetCents);
  el('bdImssVal').textContent = formatMxn(res.imss.totalCents);
  el('bdNetVal').textContent = formatMxn(res.netCents);

  // Badges
  const subPill = el('subsidioPill');
  if (res.subsidioEligible) {
    subPill.textContent = t.subsidioBadgeApplied.replace('{sub}', formatMxn(res.subsidioAppliedCents));
    subPill.classList.add('is-accent');
  } else {
    subPill.textContent = t.subsidioBadgeOver.replace('{cap}', formatMxn(yrParams.subsidioCapMonthlyCents));
    subPill.classList.remove('is-accent');
  }

  const flagPill = el('imssFlagPill');
  if (res.isMinWageExempt) {
    flagPill.textContent = t.art36Badge;
    flagPill.classList.add('is-accent');
    flagPill.hidden = false;
  } else if (res.sbcCapped) {
    flagPill.textContent = t.sbcCapBadge.replace('{cap}', formatMxn(res.sbcCapDailyCents));
    flagPill.classList.remove('is-accent');
    flagPill.hidden = false;
  } else {
    flagPill.hidden = true;
  }

  // Detail key-values
  el('valIsrTier').textContent = `#${res.isrTier.tier} (${(res.isrTier.rateBps / 100).toFixed(2)}%)`;
  el('valLowerLimit').textContent = formatMxn(res.isrTier.lower);
  el('valExcess').textContent = `${formatMxn(res.isrTier.excess)} → ${formatMxn(res.isrTier.marginalTax)}`;
  el('valFixedQuota').textContent = formatMxn(res.isrTier.fixed);
  el('valIsrGross').textContent = formatMxn(res.isrGrossCents);
  el('valSubsidio').textContent = '−' + formatMxn(res.subsidioAppliedCents);
  el('valIsrFinal').textContent = formatMxn(res.isrNetCents);

  el('valSbcDaily').textContent = formatMxn(res.sbcDailyCents);
  el('valEymExc').textContent = formatMxn(res.imss.eymExcedenteCents);
  el('valEymDin').textContent = formatMxn(res.imss.eymDineroCents);
  el('valGmp').textContent = formatMxn(res.imss.gmpCents);
  el('valIv').textContent = formatMxn(res.imss.ivCents);
  el('valRcv').textContent = formatMxn(res.imss.rcvCents);
  el('valImssTotal').textContent = formatMxn(res.imss.totalCents);

  renderIsrTable(res, t);
  syncTabs();
}

// Event wiring
for (const btn of document.querySelectorAll('[data-tab]')) {
  btn.onclick = () => {
    activeMobileTab = btn.dataset.tab;
    syncTabs();
  };
}

for (const btn of document.querySelectorAll('[data-right-tab]')) {
  btn.onclick = () => {
    activeRightTab = btn.dataset.rightTab;
    syncTabs();
  };
}

window.addEventListener('resize', syncTabs);

for (const btn of document.querySelectorAll('[data-dir]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, direction: btn.dataset.dir });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-year]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, taxYear: btn.dataset.year });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-period]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, period: btn.dataset.period });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-zone]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, zone: btn.dataset.zone });
    saveState();
    render();
  };
}

el('factorSelect').onchange = () => {
  state = normalizeConfig({ ...state, integrationBps: Number(el('factorSelect').value) });
  saveState();
  render();
};

el('art36ToggleBtn').onclick = () => {
  state = normalizeConfig({ ...state, exemptArt36: !state.exemptArt36 });
  saveState();
  render();
};

function updateAmountCents(nextCents) {
  invalidAmount = null;
  state = normalizeConfig({ ...state, amountCents: nextCents });
  saveState();
  render();
}

el('amountDown').onclick = () => updateAmountCents(Math.max(0, state.amountCents - 100_000));
el('amountUp').onclick = () => updateAmountCents(state.amountCents + 100_000);

el('amountInput').oninput = () => {
  const raw = el('amountInput').value;
  const parsed = parseAmountInput(raw);
  if (!parsed.ok) {
    invalidAmount = raw;
    render();
    return;
  }
  updateAmountCents(parsed.cents);
};

el('amountInput').onblur = () => {
  el('amountInput').value = invalidAmount ?? centsToMxn(state.amountCents).toFixed(2);
};

for (const btn of document.querySelectorAll('[data-preset]')) {
  btn.onclick = () => updateAmountCents(mxnToCents(Number(btn.dataset.preset), 1_500_000));
}

el('copySummary').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = evaluatePayroll(state);
  const text = t.summaryTemplate
    .replace('{year}', res.config.taxYear)
    .replace('{period}', periodLabelText(res.config.period, t))
    .replace('{gross}', formatMxn(res.grossCents))
    .replace('{isrNet}', formatMxn(res.isrNetCents))
    .replace('{sub}', formatMxn(res.subsidioAppliedCents))
    .replace('{imss}', formatMxn(res.imss.totalCents))
    .replace('{net}', formatMxn(res.netCents))
    .replace('{rate}', res.effectiveTaxRatePct.toFixed(1));
  await copyTextWithFallback(text, t.copied, t.copyFallback);
};

el('exportCsvBtn').onclick = () => {
  const code = currentLang();
  const t = messages[code];
  const res = evaluatePayroll(state);
  const csv = buildPayrollCsv(res, {
    gross: t.bdGross,
    isrGross: t.rowIsrGross,
    subsidio: t.rowSubsidio,
    isrNet: t.rowIsrFinal,
    imssEymExc: t.rowEymExc,
    imssEymDin: t.rowEymDin,
    imssGmp: t.rowGmp,
    imssIv: t.rowIv,
    imssRcv: t.rowRcv,
    imssTotal: t.rowImssTotal,
    net: t.bdNet
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', `mx-isr-neto-${res.config.taxYear}-${res.config.period}.csv`);
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t.csvExported);
};

el('printBtn').onclick = () => {
  window.print();
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state, invalidAmount };
  invalidAmount = null;
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  invalidAmount = lastUndoSnapshot.invalidAmount;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
