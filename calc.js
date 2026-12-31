'use strict';

// Single-engine adapter for mx-isr-neto backed by calculator-kit (calc-kit.js + calc-descriptor.js).
// Source of truth: tools/calculator-kit/descriptor.json (compiled with lockfile & independent oracles).
// All monetary amounts operate in exact integer centavos via BigInt inside the deterministic DAG engine.

const _CK = (typeof module !== 'undefined' && module.exports)
  ? require('./calc-kit.js')
  : globalThis.CalculatorKit;
const _DESC = (typeof module !== 'undefined' && module.exports)
  ? require('./calc-descriptor.js')
  : globalThis.CalculatorDescriptor;

if (!_CK || !_DESC) {
  throw new Error('mx-isr-neto: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
}

const _ENGINE = _CK.createCalculatorEngine(_DESC);
const _MX_PARAMS = _DESC.params.mx2025_2026;

const LAW_META = Object.freeze({
  region: _DESC.LAW_META.region,
  taxYear: _DESC.LAW_META.taxYear,
  effectiveFrom: '2026-01-01',
  reviewDue: _DESC.LAW_META.reviewDue,
  authority: _DESC.LAW_META.authority,
  officialUrl: _DESC.LAW_META.officialUrl
});

const MAX_SALARY_CENTS = Number(_MX_PARAMS.maxSalaryCents);

const PERIODS = Object.freeze({
  monthly: Object.freeze({ id: 'monthly', daysNum: 304, daysDen: 10, daysLabel: 30.4 }),
  quincenal: Object.freeze({ id: 'quincenal', daysNum: 15, daysDen: 1, daysLabel: 15 }),
  semanal: Object.freeze({ id: 'semanal', daysNum: 7, daysDen: 1, daysLabel: 7 })
});

const INTEGRATION_PRESETS = Object.freeze([
  Object.freeze({ id: 'y1', bps: 10493, years: 1 }),
  Object.freeze({ id: 'y2', bps: 10507, years: 2 }),
  Object.freeze({ id: 'y3', bps: 10521, years: 3 }),
  Object.freeze({ id: 'y5', bps: 10548, years: 5 }),
  Object.freeze({ id: 'none', bps: 10000, years: 0 })
]);

function _mapIsrRows(rows) {
  return Object.freeze(rows.map(r => Object.freeze({
    tier: Number(r.tier),
    lower: Number(r.lower),
    upper: r.max === null ? Infinity : Number(r.max),
    fixed: Number(r.fixed),
    rateBps: Number(r.rateBps)
  })));
}

const YEAR_PARAMS = Object.freeze(Object.fromEntries(
  Object.entries(_MX_PARAMS.years).map(([yr, p]) => [yr, Object.freeze({
    year: yr,
    umaDailyCents: Number(p.umaDailyCents),
    umaMonthlyCents: Number(p.umaMonthlyCents),
    smgDailyCents: Number(p.smgDailyCents),
    smgZlfnDailyCents: Number(p.smgZlfnDailyCents),
    subsidioRateBps: Number(p.subsidioRateBps),
    subsidioCapMonthlyCents: Number(p.subsidioCapMonthlyCents),
    isrTable: _mapIsrRows(p.tables.monthly)
  })])
));

function parseUtcDateMs(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ''));
  if (!m) return NaN;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function isLawReviewOverdue(nowInput = new Date()) {
  const dueMs = parseUtcDateMs(LAW_META.reviewDue);
  if (!Number.isFinite(dueMs)) return false;
  const d = nowInput instanceof Date ? nowInput : new Date(nowInput);
  if (Number.isNaN(d.getTime())) return false;
  const todayUtcMs = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  return todayUtcMs > dueMs;
}

function clampCents(centsInput, fallback = 1_500_000) {
  const n = Number(centsInput);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(MAX_SALARY_CENTS, Math.max(0, Math.round(n)));
}

function mxnToCents(mxnInput, fallbackCents = 0) {
  const n = Number(mxnInput);
  if (!Number.isFinite(n)) return fallbackCents;
  return clampCents(Math.round(n * 100), fallbackCents);
}

function centsToMxn(cents) {
  return Math.round(cents) / 100;
}

function parseAmountInput(raw) {
  if (typeof raw !== 'string') return { ok: false, cents: null, reason: 'invalid' };
  const parsed = _CK.parseStrictInputNumber(raw, {
    digits: 2,
    decimal: '.',
    group: ',',
    allowGrouping: true,
    signed: false,
    min: 0n,
    max: BigInt(MAX_SALARY_CENTS)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, cents: null, reason: parsed.reason || parsed.status };
  }
  return { ok: true, cents: _CK.toSafeIntegerOrThrow(parsed.value), reason: null };
}

function normalizeConfig(input = {}) {
  const direction = input.direction === 'netToGross' ? 'netToGross' : 'grossToNet';
  const period = Object.hasOwn(PERIODS, input.period) ? input.period : 'monthly';
  const taxYear = Object.hasOwn(YEAR_PARAMS, String(input.taxYear)) ? String(input.taxYear) : '2026';
  const zone = input.zone === 'zlfn' ? 'zlfn' : 'general';
  const amountCents = clampCents(input.amountCents, 1_500_000);
  const validPreset = INTEGRATION_PRESETS.some(p => p.bps === Number(input.integrationBps));
  const integrationBps = validPreset ? Number(input.integrationBps) : 10493;
  const exemptArt36 = input.exemptArt36 !== false;
  return { direction, period, taxYear, zone, amountCents, integrationBps, exemptArt36 };
}

function buildPeriodIsrTable(taxYear, periodId) {
  const yr = Object.hasOwn(_MX_PARAMS.years, String(taxYear)) ? String(taxYear) : '2026';
  const pd = Object.hasOwn(PERIODS, periodId) ? periodId : 'monthly';
  return _mapIsrRows(_MX_PARAMS.years[yr].tables[pd]);
}

function _evalDateForYear(taxYear) {
  return String(taxYear) === '2025' ? '2025-06-01' : '2026-06-01';
}

function _toNum(v) {
  return typeof v === 'bigint' ? _CK.toSafeIntegerOrThrow(v) : Number(v);
}

function calculateGrossToNet(grossCentsInput, opts = {}) {
  const cfg = normalizeConfig({ ...opts, amountCents: grossCentsInput, direction: 'grossToNet' });
  const evalRes = _ENGINE.evaluate({
    direction: 'grossToNet',
    taxYear: cfg.taxYear,
    period: cfg.period,
    zone: cfg.zone,
    amountCents: String(cfg.amountCents),
    integrationBps: String(cfg.integrationBps),
    exemptArt36: cfg.exemptArt36
  }, { evaluationDate: opts.evaluationDate || _evalDateForYear(cfg.taxYear) });

  if (!evalRes.actionsAllowed || !evalRes.snapshot) {
    return { config: cfg, error: evalRes.reason || 'invalid' };
  }

  const out = evalRes.snapshot.outputs;
  const table = buildPeriodIsrTable(cfg.taxYear, cfg.period);
  const tierNum = _toNum(out.isrTierNum);
  const matchedRow = table.find(r => r.tier === tierNum) || table[0];
  const grossCents = _toNum(out.grossCents);
  const isrGrossCents = _toNum(out.isrGrossCents);
  const isrNetCents = _toNum(out.isrNetCents);
  const imssTotalCents = _toNum(out.imssTotalCents);
  const totalDeductionsCents = _toNum(out.totalDeductionsCents);
  const netCents = _toNum(out.netCents);
  const effectiveTaxRatePct = grossCents > 0 ? (totalDeductionsCents / grossCents) * 100 : 0;

  return {
    config: cfg,
    grossCents,
    isrGrossCents,
    isrTier: {
      tier: tierNum,
      lower: _toNum(out.isrLowerCents),
      upper: matchedRow.upper,
      fixed: _toNum(out.isrFixedCents),
      rateBps: _toNum(out.isrRateBps),
      excess: _toNum(out.isrExcessCents),
      marginalTax: _toNum(out.isrMarginalCents),
      isrGross: isrGrossCents
    },
    subsidioEligible: Boolean(out.subsidioEligible),
    subsidioAllowedCents: _toNum(out.subsidioAllowedCents),
    subsidioAppliedCents: _toNum(out.subsidioAppliedCents),
    isrNetCents,
    dailyGrossCents: _toNum(out.dailyGrossCents),
    sbcDailyCents: _toNum(out.sbcDailyCents),
    sbcCapped: Boolean(out.sbcCapped),
    smgDailyCents: _toNum(out.smgDailyCents),
    umaDailyCents: _toNum(out.umaDailyCents),
    uma3DailyCents: _toNum(out.uma3DailyCents),
    sbcCapDailyCents: _toNum(out.sbcCapDailyCents),
    isMinWageExempt: Boolean(out.isMinWageExempt),
    imss: {
      eymExcedenteCents: _toNum(out.eymExcedenteCents),
      eymDineroCents: _toNum(out.eymDineroCents),
      gmpCents: _toNum(out.gmpCents),
      ivCents: _toNum(out.ivCents),
      rcvCents: _toNum(out.rcvCents),
      totalCents: imssTotalCents
    },
    totalDeductionsCents,
    netCents,
    effectiveTaxRatePct,
    table
  };
}

function calculateNetToGross(targetNetCentsInput, opts = {}) {
  const targetNetCents = targetNetCentsInput ?? 1_500_000;
  const config = normalizeConfig({ ...opts, direction: 'netToGross', amountCents: targetNetCents });
  if (!Number.isSafeInteger(targetNetCents) || targetNetCents < 0) return { config, error: 'amount' };

  const evalDate = opts.evaluationDate || _evalDateForYear(config.taxYear);
  const revRes = _ENGINE.evaluate({
    direction: 'netToGross',
    taxYear: config.taxYear,
    period: config.period,
    zone: config.zone,
    amountCents: String(targetNetCents),
    integrationBps: String(config.integrationBps),
    exemptArt36: config.exemptArt36
  }, { evaluationDate: evalDate });

  if (!revRes.actionsAllowed || !revRes.snapshot) {
    const maxNetSlot = revRes.outputs?.maxNetCents;
    if (maxNetSlot?.status === 'ok') {
      const maxNetCents = _toNum(maxNetSlot.value);
      if (targetNetCents > maxNetCents) {
        return { config, error: 'cap', targetNetCents, maxNetCents, maxGrossCents: MAX_SALARY_CENTS };
      }
      return { config, error: 'gap', targetNetCents };
    }
    if (targetNetCents > MAX_SALARY_CENTS) {
      const capCheck = calculateGrossToNet(MAX_SALARY_CENTS, opts);
      return { config, error: 'cap', targetNetCents, maxNetCents: capCheck.netCents, maxGrossCents: MAX_SALARY_CENTS };
    }
    return { config, error: 'gap', targetNetCents };
  }

  const solvedGrossCents = _toNum(revRes.snapshot.outputs.solvedGrossCents);
  const fwd = calculateGrossToNet(solvedGrossCents, { ...opts, evaluationDate: evalDate });
  if (fwd.error) return { config, error: fwd.error, targetNetCents };
  const netGapCents = fwd.netCents - targetNetCents;
  if (Math.abs(netGapCents) > 1) return { config, error: 'gap', targetNetCents };

  return {
    ...fwd,
    config,
    targetNetCents,
    netGapCents
  };
}

function evaluatePayroll(input = {}) {
  const cfg = normalizeConfig(input);
  if (cfg.direction === 'netToGross') return calculateNetToGross(input.amountCents ?? cfg.amountCents, cfg);
  return calculateGrossToNet(cfg.amountCents, cfg);
}

function formatMxn(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(Math.round(cents)) / 100;
  return sign + '$' + abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function sanitizeCsvCell(val) {
  return _CK.formatCsvCell({ kind: 'text', value: String(val ?? '') });
}

function buildPayrollCsv(result, labels = {}) {
  if (result.error) throw new RangeError(result.error);
  const rows = [
    [labels.colConcept || 'Concept', labels.colAmount || 'Amount (MXN)', labels.colNotes || 'Notes'],
    [labels.gross || 'Gross Salary', (result.grossCents / 100).toFixed(2), `${result.config.period} (${result.config.taxYear})`],
    [labels.isrGross || 'ISR before Subsidio', (result.isrGrossCents / 100).toFixed(2), `Tier ${result.isrTier.tier} (${(result.isrTier.rateBps / 100).toFixed(2)}%)`],
    [labels.subsidio || 'Subsidio para el Empleo', (-result.subsidioAppliedCents / 100).toFixed(2), result.subsidioEligible ? 'Applied' : 'Above threshold'],
    [labels.isrNet || 'ISR Retained', (result.isrNetCents / 100).toFixed(2), 'SAT Anexo 8 RMF'],
    [labels.imssEymExc || 'IMSS E.yM. Excedente 3 UMA (0.40%)', (result.imss.eymExcedenteCents / 100).toFixed(2), `SBC ${(result.sbcDailyCents / 100).toFixed(2)}/day`],
    [labels.imssEymDin || 'IMSS Prestaciones en Dinero (0.25%)', (result.imss.eymDineroCents / 100).toFixed(2), 'LSS'],
    [labels.imssGmp || 'IMSS Gastos Medicos Pensionados (0.375%)', (result.imss.gmpCents / 100).toFixed(2), 'LSS'],
    [labels.imssIv || 'IMSS Invalidez y Vida (0.625%)', (result.imss.ivCents / 100).toFixed(2), 'LSS'],
    [labels.imssRcv || 'IMSS Cesantia y Vejez (1.125%)', (result.imss.rcvCents / 100).toFixed(2), 'LSS'],
    [labels.imssTotal || 'Total IMSS Employee Quota', (result.imss.totalCents / 100).toFixed(2), result.isMinWageExempt ? 'Exempt Art. 36 LSS' : 'Cuota obrera'],
    [labels.net || 'Net Pay', (result.netCents / 100).toFixed(2), `Effective rate ${result.effectiveTaxRatePct.toFixed(2)}%`]
  ];
  return _CK.serializeCsvWithBom(rows.map(r => r.map(v => ({ kind: 'text', value: String(v ?? '') }))));
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    MAX_SALARY_CENTS,
    PERIODS,
    INTEGRATION_PRESETS,
    YEAR_PARAMS,
    ENGINE_VERSION: _CK.ENGINE_VERSION,
    parseUtcDateMs,
    isLawReviewOverdue,
    clampCents,
    mxnToCents,
    centsToMxn,
    parseAmountInput,
    normalizeConfig,
    buildPeriodIsrTable,
    calculateGrossToNet,
    calculateNetToGross,
    evaluatePayroll,
    formatMxn,
    sanitizeCsvCell,
    buildPayrollCsv
  };
}
