# LAW-SPEC: Mexico SAT 2026 Monthly ISR Personal Income Tax (`mx-isr-neto`)

## 1. Metadata & Effective Window
- **App Slug**: `mx-isr-neto`
- **Jurisdiction**: Mexico (MX — Servicio de Administración Tributaria / SAT)
- **Statute / Scheme**: Ley del Impuesto sobre la Renta Art. 96 & Anexo 8 RMF 2026 (Published DOF 28 Dec 2025) — 11-Bracket Monthly ISR Table (1.92% to 35.00%)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: MXN ($); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Servicio de Administración Tributaria (SAT) | Anexo 8 de la Resolución Miscelánea Fiscal para 2026 — Tarifa Mensual ISR Personas Físicas (Art. 96 LISR) | https://www.sat.gob.mx/ |
| S2 | Diario Oficial de la Federación (DOF) | Publicación Anexo 8 RMF 2026 (28 de diciembre de 2025) | https://www.dof.gob.mx/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `monthlyTaxableIncomeMxn` | number | `>= 0` | `20000` | Monthly taxable salary/income (*base gravable*) in MXN. |

### 3.2 Core Statutory Constants (2026 Monthly ISR Table — Anexo 8 RMF 2026, S1, S2)
| Límite Inferior | Límite Superior | Cuota Fija | % Excedente |
|---|---|---|---|
| 0.01 | 844.59 | 0.00 | 1.92% |
| 844.60 | 7,168.51 | 16.22 | 6.40% |
| 7,168.52 | 12,598.02 | 420.95 | 10.88% |
| 12,598.03 | 14,644.64 | 1,011.68 | 16.00% |
| 14,644.65 | 17,533.64 | 1,339.14 | 17.92% |
| 17,533.65 | 35,362.83 | 1,856.84 | 21.36% |
| 35,362.84 | 55,736.68 | 5,665.16 | 23.52% |
| 55,736.69 | 106,410.50 | 10,457.09 | 30.00% |
| 106,410.51 | 141,880.66 | 25,659.23 | 32.00% |
| 141,880.67 | 425,641.99 | 37,009.69 | 34.00% |
| 425,642.00 | En adelante | 133,488.54 | 35.00% |

### 3.3 Exact Calculation Algorithm
```text
row = findMonthlyBracket2026(monthlyTaxableIncomeMxn)
isrMxn = round2(row.cuotaFija + (monthlyTaxableIncomeMxn - row.limiteInferior) * row.rate)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Monthly MXN 10,000 -> 420.95 + 2,831.48 × 10.88% = MXN 729.02)**: `monthlyTaxableIncomeMxn=10000, isrMxn=729.02` (S1).
2. **Case 2 (Monthly MXN 20,000 -> 1,856.84 + 2,466.35 × 21.36% = MXN 2,383.65)**: `monthlyTaxableIncomeMxn=20000, isrMxn=2383.65` (S1).
3. **Case 3 (Monthly MXN 40,000 -> 5,665.16 + 4,637.16 × 23.52% = MXN 6,755.82)**: `monthlyTaxableIncomeMxn=40000, isrMxn=6755.82` (S1).
4. **Case 4 (Monthly MXN 80,000 -> 10,457.09 + 24,263.31 × 30.00% = MXN 17,736.08)**: `monthlyTaxableIncomeMxn=80000, isrMxn=17736.08` (S1).
5. **Case 5 (Monthly MXN 500,000 -> 133,488.54 + 74,358.00 × 35.00% = MXN 159,513.84)**: `monthlyTaxableIncomeMxn=500000, isrMxn=159513.84` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Mexico SAT 2026 Anexo 8 monthly ISR table (11 brackets 1.92%-35%) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | R0 read-only runtime audit confirmed MATCH across all 5 gross ISR spot checks (calc.js YEAR_PARAMS['2026'].isrTable and app.js taxYear='2026'); upgraded to R0-VERIFIED. | S1, S2 |
