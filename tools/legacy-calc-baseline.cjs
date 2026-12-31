'use strict';

// Mexico Monthly ISR (Anexo 8 RMF 2025/2026), Subsidio para el Empleo (UMA-linked decree),
// and IMSS Employee Quota (Cuota Obrera LSS) calculation engine.
// All monetary amounts are computed in integer centavos (1 MXN = 100 centavos) for zero rounding drift.

const LAW_META = Object.freeze({
  region: 'MX',
  taxYear: '2025-2026',
  effectiveFrom: '2026-01-01',
  reviewDue: '2027-01-01',
  authority: 'SAT · IMSS · INEGI · CONASAMI (Anexo 8 RMF 2026, LSS, Decreto Subsidio)',
  officialUrl: 'https://www.sat.gob.mx/'
});

const MAX_SALARY_CENTS = 100_000_000_00; // 100,000,000.00 MXN
const DAYS_PER_MONTH_NUM = 304; // 30.4 days = 304 / 10
const DAYS_PER_MONTH_DEN = 10;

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

// Monthly ISR 11-tier tables (Anexo 8 RMF) in integer centavos and basis points (1% = 100 bps).
const YEAR_PARAMS = Object.freeze({
  '2026': Object.freeze({
    year: '2026',
    umaDailyCents: 11731,       // INEGI 2026 (from Feb 1, 2026): $117.31 MXN
    umaMonthlyCents: 356622,    // $3,566.22 MXN
    smgDailyCents: 31504,       // CONASAMI 2026 General: $315.04 MXN
    smgZlfnDailyCents: 44087,   // CONASAMI 2026 ZLFN: $440.87 MXN
    subsidioRateBps: 1502,      // 15.02% of monthly UMA ($535.65 MXN)
    subsidioCapMonthlyCents: 1149266, // $11,492.66 MXN
    isrTable: Object.freeze([
      Object.freeze({ tier: 1, lower: 1, upper: 84459, fixed: 0, rateBps: 192 }),
      Object.freeze({ tier: 2, lower: 84460, upper: 716851, fixed: 1622, rateBps: 640 }),
      Object.freeze({ tier: 3, lower: 716852, upper: 1259802, fixed: 42095, rateBps: 1088 }),
      Object.freeze({ tier: 4, lower: 1259803, upper: 1464464, fixed: 101168, rateBps: 1600 }),
      Object.freeze({ tier: 5, lower: 1464465, upper: 1753364, fixed: 133914, rateBps: 1792 }),
      Object.freeze({ tier: 6, lower: 1753365, upper: 3536283, fixed: 185684, rateBps: 2136 }),
      Object.freeze({ tier: 7, lower: 3536284, upper: 5573668, fixed: 566516, rateBps: 2352 }),
      Object.freeze({ tier: 8, lower: 5573669, upper: 10641050, fixed: 1045709, rateBps: 3000 }),
      Object.freeze({ tier: 9, lower: 10641051, upper: 14188066, fixed: 2565923, rateBps: 3200 }),
      Object.freeze({ tier: 10, lower: 14188067, upper: 42564199, fixed: 3700969, rateBps: 3400 }),
      Object.freeze({ tier: 11, lower: 42564200, upper: Infinity, fixed: 13348854, rateBps: 3500 })
    ])
  }),
  '2025': Object.freeze({
    year: '2025',
    umaDailyCents: 11314,       // INEGI 2025: $113.14 MXN
    umaMonthlyCents: 343946,    // $3,439.46 MXN
    smgDailyCents: 27880,       // CONASAMI 2025 General: $278.80 MXN
    smgZlfnDailyCents: 41988,   // CONASAMI 2025 ZLFN: $419.88 MXN
    subsidioRateBps: 1380,      // 13.80% of monthly UMA ($474.65 MXN)
    subsidioCapMonthlyCents: 1017100, // $10,171.00 MXN
    isrTable: Object.freeze([
      Object.freeze({ tier: 1, lower: 1, upper: 74604, fixed: 0, rateBps: 192 }),
      Object.freeze({ tier: 2, lower: 74605, upper: 633205, fixed: 1432, rateBps: 640 }),
      Object.freeze({ tier: 3, lower: 633206, upper: 1112801, fixed: 37183, rateBps: 1088 }),
      Object.freeze({ tier: 4, lower: 1112802, upper: 1293582, fixed: 89363, rateBps: 1600 }),
      Object.freeze({ tier: 5, lower: 1293583, upper: 1548771, fixed: 118288, rateBps: 1792 }),
      Object.freeze({ tier: 6, lower: 1548772, upper: 3123649, fixed: 164018, rateBps: 2136 }),
      Object.freeze({ tier: 7, lower: 3123650, upper: 4923300, fixed: 500412, rateBps: 2352 }),
      Object.freeze({ tier: 8, lower: 4923301, upper: 9399390, fixed: 923689, rateBps: 3000 }),
      Object.freeze({ tier: 9, lower: 9399391, upper: 12532520, fixed: 2266517, rateBps: 3200 }),
      Object.freeze({ tier: 10, lower: 12532521, upper: 37597561, fixed: 3269118, rateBps: 3400 }),
      Object.freeze({ tier: 11, lower: 37597562, upper: Infinity, fixed: 11791232, rateBps: 3500 })
    ])
  })
});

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

function normalizeConfig(input = {}) {
  const direction = input.direction === 'netToGross' ? 'netToGross' : 'grossToNet';
  const period = Object.hasOwn(PERIODS, input.period) ? input.period : 'monthly';
  const taxYear = Object.hasOwn(YEAR_PARAMS, String(input.taxYear)) ? String(input.taxYear) : '2026';
  const zone = input.zone === 'zlfn' ? 'zlfn' : 'general';
  const amountCents = clampCents(input.amountCents, 1_500_000); // Default $15,000.00 MXN
  const validPreset = INTEGRATION_PRESETS.some(p => p.bps === Number(input.integrationBps));
  const integrationBps = validPreset ? Number(input.integrationBps) : 10493;
  const exemptArt36 = input.exemptArt36 !== false;
  return { direction, period, taxYear, zone, amountCents, integrationBps, exemptArt36 };
}

function scaleForPeriod(monthlyCents, periodInfo) {
  if (periodInfo.id === 'monthly') return monthlyCents;
  // Scale by periodDays / 30.4 using exact rational arithmetic (daysNum/daysDen) * (10/304).
  return Math.round((monthlyCents * periodInfo.daysNum * DAYS_PER_MONTH_DEN) / (periodInfo.daysDen * DAYS_PER_MONTH_NUM));
}

function buildPeriodIsrTable(taxYear, periodId) {
  const params = YEAR_PARAMS[taxYear] || YEAR_PARAMS['2026'];
  const pInfo = PERIODS[periodId] || PERIODS.monthly;
  if (pInfo.id === 'monthly') return params.isrTable;
  const out = [];
  let prevUpper = 0;
  for (let i = 0; i < params.isrTable.length; i++) {
    const row = params.isrTable[i];
    const lower = i === 0 ? 1 : prevUpper + 1;
    const upper = row.upper === Infinity ? Infinity : scaleForPeriod(row.upper, pInfo);
    out.push({
      tier: row.tier,
      lower,
      upper,
      fixed: scaleForPeriod(row.fixed, pInfo),
      rateBps: row.rateBps
    });
    prevUpper = upper;
  }
  return out;
}

function computeIsrTier(taxableCents, table) {
  if (taxableCents <= 0) {
    return { tier: 1, lower: table[0].lower, upper: table[0].upper, fixed: 0, rateBps: table[0].rateBps, excess: 0, marginalTax: 0, isrGross: 0 };
  }
  let matched = table[table.length - 1];
  for (const row of table) {
    if (taxableCents >= row.lower && taxableCents <= row.upper) {
      matched = row;
      break;
    }
  }
  const excess = Math.max(0, taxableCents - matched.lower);
  const marginalTax = Math.round((excess * matched.rateBps) / 10000);
  const isrGross = matched.fixed + marginalTax;
  return {
    tier: matched.tier,
    lower: matched.lower,
    upper: matched.upper,
    fixed: matched.fixed,
    rateBps: matched.rateBps,
    excess,
    marginalTax,
    isrGross
  };
}

function calculateGrossToNet(grossCentsInput, opts = {}) {
  const cfg = normalizeConfig({ ...opts, amountCents: grossCentsInput, direction: 'grossToNet' });
  const params = YEAR_PARAMS[cfg.taxYear];
  const pInfo = PERIODS[cfg.period];
  const grossCents = cfg.amountCents;

  // 1. SAT ISR (11-tier progressive tariff)
  const table = buildPeriodIsrTable(cfg.taxYear, cfg.period);
  const isrCalc = computeIsrTier(grossCents, table);

  // 2. Subsidio para el Empleo (UMA-linked flat credit, no cash refund if subsidio > ISR)
  const monthlyEquivCents = pInfo.id === 'monthly'
    ? grossCents
    : Math.round((grossCents * DAYS_PER_MONTH_NUM * pInfo.daysDen) / (DAYS_PER_MONTH_DEN * pInfo.daysNum));
  const subsidioMonthlyCents = Math.round((params.umaMonthlyCents * params.subsidioRateBps) / 10000);
  const subsidioPeriodMaxCents = scaleForPeriod(subsidioMonthlyCents, pInfo);
  const subsidioEligible = grossCents > 0 && monthlyEquivCents <= params.subsidioCapMonthlyCents;
  const subsidioAllowedCents = subsidioEligible ? subsidioPeriodMaxCents : 0;
  const subsidioAppliedCents = Math.min(isrCalc.isrGross, subsidioAllowedCents);
  const isrNetCents = isrCalc.isrGross - subsidioAppliedCents;

  // 3. IMSS Employee Quota (Cuota Obrera)
  const dailyGrossCents = Math.round((grossCents * pInfo.daysDen) / pInfo.daysNum);
  const smgDailyCents = cfg.zone === 'zlfn' ? params.smgZlfnDailyCents : params.smgDailyCents;
  const sbcUncappedDailyCents = Math.round((dailyGrossCents * cfg.integrationBps) / 10000);
  const sbcCapDailyCents = 25 * params.umaDailyCents;
  const sbcDailyCents = Math.min(sbcCapDailyCents, sbcUncappedDailyCents);
  const sbcCapped = sbcUncappedDailyCents > sbcCapDailyCents;

  const isMinWageExempt = cfg.exemptArt36 && grossCents > 0 && dailyGrossCents <= smgDailyCents;
  const uma3DailyCents = 3 * params.umaDailyCents;
  const excedenteDailyCents = Math.max(0, sbcDailyCents - uma3DailyCents);

  let eymExcedenteCents = 0; // 0.40% above 3 UMA
  let eymDineroCents = 0;    // 0.25% of SBC
  let gmpCents = 0;          // 0.375% of SBC
  let ivCents = 0;           // 0.625% of SBC
  let rcvCents = 0;          // 1.125% of SBC

  if (grossCents > 0 && !isMinWageExempt) {
    eymExcedenteCents = Math.round((excedenteDailyCents * pInfo.daysNum * 40) / (pInfo.daysDen * 10000));
    eymDineroCents = Math.round((sbcDailyCents * pInfo.daysNum * 25) / (pInfo.daysDen * 10000));
    gmpCents = Math.round((sbcDailyCents * pInfo.daysNum * 375) / (pInfo.daysDen * 100000));
    ivCents = Math.round((sbcDailyCents * pInfo.daysNum * 625) / (pInfo.daysDen * 100000));
    rcvCents = Math.round((sbcDailyCents * pInfo.daysNum * 1125) / (pInfo.daysDen * 100000));
  }

  const imssTotalCents = eymExcedenteCents + eymDineroCents + gmpCents + ivCents + rcvCents;
  const totalDeductionsCents = isrNetCents + imssTotalCents;
  const netCents = grossCents - totalDeductionsCents;
  const effectiveTaxRatePct = grossCents > 0 ? (totalDeductionsCents / grossCents) * 100 : 0;

  return {
    config: cfg,
    grossCents,
    isrGrossCents: isrCalc.isrGross,
    isrTier: isrCalc,
    subsidioEligible,
    subsidioAllowedCents,
    subsidioAppliedCents,
    isrNetCents,
    dailyGrossCents,
    sbcDailyCents,
    sbcCapped,
    smgDailyCents,
    umaDailyCents: params.umaDailyCents,
    uma3DailyCents,
    sbcCapDailyCents,
    isMinWageExempt,
    imss: {
      eymExcedenteCents,
      eymDineroCents,
      gmpCents,
      ivCents,
      rcvCents,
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
  if (!Number.isSafeInteger(targetNetCents) || targetNetCents < 0) return {config, error: 'amount'};
  const maxNetCents = calculateGrossToNet(MAX_SALARY_CENTS, opts).netCents;
  if (targetNetCents > maxNetCents) {
    return { config, error: 'cap', targetNetCents, maxNetCents, maxGrossCents: MAX_SALARY_CENTS };
  }
  if (targetNetCents === 0) {
    const res = calculateGrossToNet(0, opts);
    return { ...res, config, targetNetCents: 0, netGapCents: 0 };
  }

  let lo = targetNetCents;
  let hi = Math.min(MAX_SALARY_CENTS, Math.max(targetNetCents * 2 + 500_000, 100_000));
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const probe = calculateGrossToNet(mid, opts);
    if (probe.netCents >= targetNetCents) hi = mid;
    else lo = mid + 1;
  }

  // Refine in tiny neighborhood to handle Subsidio cliff or Art. 36 step jumps cleanly.
  let best = calculateGrossToNet(lo, opts);
  let bestDiff = Math.abs(best.netCents - targetNetCents);
  const start = Math.max(targetNetCents, lo - 10);
  const end = Math.min(MAX_SALARY_CENTS, lo + 10);
  for (let g = start; g <= end; g++) {
    const cand = calculateGrossToNet(g, opts);
    const diff = Math.abs(cand.netCents - targetNetCents);
    if (diff < bestDiff || (diff === bestDiff && cand.netCents >= targetNetCents && best.netCents < targetNetCents)) {
      best = cand;
      bestDiff = diff;
    }
  }

  if (bestDiff > 1) return {config, error: 'gap', targetNetCents};
  return {
    ...best,
    config: normalizeConfig({ ...opts, amountCents: targetNetCents, direction: 'netToGross' }),
    targetNetCents,
    netGapCents: best.netCents - targetNetCents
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
  const str = String(val ?? '');
  const escaped = /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
  if (/[",\n\r]/.test(escaped)) return '"' + escaped.replaceAll('"', '""') + '"';
  return escaped;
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
  return '\uFEFF' + rows.map(r => r.map(sanitizeCsvCell).join(',')).join('\r\n') + '\r\n';
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    MAX_SALARY_CENTS,
    PERIODS,
    INTEGRATION_PRESETS,
    YEAR_PARAMS,
    parseUtcDateMs,
    isLawReviewOverdue,
    clampCents,
    mxnToCents,
    centsToMxn,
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
